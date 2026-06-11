import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { MailService } from '../mail/mail.service';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { VerifyResetCodeDto } from './dto/verify-reset-code.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { SocialAuthDto } from './dto/social-auth.dto';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
    private mail: MailService,
  ) {}

  async setPin(userId: string, pin: string) {
    if (!/^\d{4,6}$/.test(pin)) throw new BadRequestException('PIN invalide');
    const hash = await bcrypt.hash(pin, 10);
    await this.prisma.utilisateur.update({
      where: { id: userId },
      data: { pin: hash },
    });
    return { ok: true };
  }

  async verifyPin(userId: string, pin: string) {
    const user = await this.prisma.utilisateur.findUnique({ where: { id: userId } });
    if (!user?.pin) throw new NotFoundException('Aucun PIN configuré');
    const match = await bcrypt.compare(pin, user.pin);
    if (!match) throw new UnauthorizedException('PIN incorrect');
    return { ok: true };
  }

  async checkEmail(email: string) {
    const normalized = email.toLowerCase().trim();
    const user = await this.prisma.utilisateur.findUnique({ where: { email: normalized } });
    return { exists: !!user };
  }

  // Génère un identifiant Eyespay public unique : "EYP" + 9 chiffres.
  // Réessaie en cas de collision (extrêmement rare).
  private async genererIdentifiantEyespay(): Promise<string> {
    for (let i = 0; i < 10; i++) {
      const chiffres = String(Math.floor(100000000 + Math.random() * 900000000));
      const id = `EYP${chiffres}`;
      const existe = await this.prisma.utilisateur.findUnique({
        where: { identifiantEyespay: id },
      });
      if (!existe) return id;
    }
    // Fallback quasi impossible à atteindre
    return `EYP${Date.now().toString().slice(-9)}`;
  }

  async register(dto: RegisterDto) {
    const normalized = dto.email.toLowerCase().trim();
    const existe = await this.prisma.utilisateur.findUnique({
      where: { email: normalized },
    });
    if (existe) throw new ConflictException('Cet email est déjà utilisé');

    // Le téléphone est unique en base : on le vérifie AVANT l'insertion pour
    // renvoyer un message clair au lieu d'une erreur 500 (contrainte Prisma).
    const telExiste = await this.prisma.utilisateur.findUnique({
      where: { telephone: dto.telephone },
    });
    if (telExiste) throw new ConflictException('Ce numéro de téléphone est déjà utilisé');

    const hash = await bcrypt.hash(dto.motDePasse, 10);
    const identifiantEyespay = await this.genererIdentifiantEyespay();

    const userData: any = {
      nom: dto.nom,
      email: normalized,
      telephone: dto.telephone,
      identifiantEyespay,
      motDePasse: hash,
      typeCompte: dto.typeCompte,
    };

    if (dto.typeCompte !== 'ADMIN') {
      userData.portefeuille = {
        create: {
          devise: 'XOF',
        },
      };
    }

    const user = await this.prisma.utilisateur.create({
      data: userData,
      include: { portefeuille: true },
    });

    if (dto.typeCompte === 'VENDEUR' && dto.nomBoutique) {
      await this.prisma.boutique.create({
        data: {
          utilisateurId: user.id,
          proprietaireId: user.id,
          nomBoutique: dto.nomBoutique,
          adresse: dto.adresse || '',
          categorie: dto.categorie || '',
          photoProfil: '',
          photoCouverture: '',
          badges: [],
          noteGlobale: 0,
          statut: 'ACTIF',
        },
      });
    }

    return this.buildResponse(user);
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.utilisateur.findUnique({
      where: { email: dto.email.toLowerCase().trim() },
      include: { portefeuille: true },
    });

    if (!user) throw new UnauthorizedException('Identifiants incorrects');

    const match = await bcrypt.compare(dto.motDePasse, user.motDePasse);
    if (!match) throw new UnauthorizedException('Identifiants incorrects');

    return this.buildResponse(user);
  }

  async socialAuth(dto: SocialAuthDto) {
    const emailNorm = dto.email.toLowerCase().trim();
    // Utilisateur existant → connexion directe (OAuth ne nécessite pas de mot de passe)
    const existing = await this.prisma.utilisateur.findUnique({
      where: { email: emailNorm },
      include: { portefeuille: true },
    });
    if (existing) return this.buildResponse(existing);

    // Nouveau utilisateur social → besoin du numéro de téléphone
    if (!dto.phone) {
      return { needsPhone: true };
    }

    const tel = dto.phone.replace(/\D/g, '').slice(-9);

    // Vérifier que le numéro n'est pas déjà utilisé
    const phoneExists = await this.prisma.utilisateur.findUnique({
      where: { telephone: tel },
    });
    if (phoneExists) {
      throw new ConflictException(
        'Ce numéro de téléphone est déjà associé à un compte EyesPay. Connectez-vous avec votre email.',
      );
    }

    // Création du compte social avec mot de passe aléatoire sécurisé
    const randomPwd = crypto.randomBytes(20).toString('hex');
    const hash = await bcrypt.hash(randomPwd, 10);

    const user = await this.prisma.utilisateur.create({
      data: {
        nom: dto.name,
        email: emailNorm,
        telephone: tel,
        motDePasse: hash,
        photoProfil: dto.picture || '',
        provider: dto.provider || 'google',
        typeCompte: 'CLIENT',
        portefeuille: { create: { devise: 'XOF' } },
      },
      include: { portefeuille: true },
    });

    return this.buildResponse(user);
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.prisma.utilisateur.findUnique({
      where: { email: dto.email },
    });
    if (!user) {
      throw new NotFoundException('Aucun compte associé à cette adresse email');
    }

    // Générer un code à 6 chiffres
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    // Supprimer les anciens tokens pour cet email
    await this.prisma.passwordResetToken.deleteMany({ where: { email: dto.email } });

    // Enregistrer le nouveau token
    await this.prisma.passwordResetToken.create({
      data: { email: dto.email, code, expiresAt },
    });

    // Envoyer le code par email
    await this.mail.sendResetCode(dto.email, code, user.nom);

    const smtpConfigured =
      process.env.MAIL_USER &&
      process.env.MAIL_USER !== 'votre_email@gmail.com';

    return {
      message: 'Code envoyé par email',
      ...(smtpConfigured ? {} : { code }),
    };
  }

  async verifyResetCode(dto: VerifyResetCodeDto) {
    const token = await this.prisma.passwordResetToken.findFirst({
      where: { email: dto.email, used: false },
      orderBy: { createdAt: 'desc' },
    });

    if (!token || token.code !== dto.code) {
      throw new BadRequestException('Code incorrect');
    }
    if (token.expiresAt < new Date()) {
      throw new BadRequestException('Code expiré, veuillez en demander un nouveau');
    }

    return { message: 'Code valide' };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const token = await this.prisma.passwordResetToken.findFirst({
      where: { email: dto.email, used: false },
      orderBy: { createdAt: 'desc' },
    });

    if (!token || token.code !== dto.code) {
      throw new BadRequestException('Code incorrect');
    }
    if (token.expiresAt < new Date()) {
      throw new BadRequestException('Code expiré, veuillez en demander un nouveau');
    }

    const hash = await bcrypt.hash(dto.nouveauMotDePasse, 10);

    await this.prisma.$transaction([
      this.prisma.utilisateur.update({
        where: { email: dto.email },
        data: { motDePasse: hash },
      }),
      this.prisma.passwordResetToken.update({
        where: { id: token.id },
        data: { used: true },
      }),
    ]);

    return { message: 'Mot de passe réinitialisé avec succès' };
  }

  private buildResponse(user: any) {
    const { motDePasse: _, ...safeUser } = user;
    return {
      token: this.jwt.sign({ sub: user.id, email: user.email, typeCompte: user.typeCompte }),
      user: safeUser,
    };
  }
}
