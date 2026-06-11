import { Injectable, Logger } from '@nestjs/common';
import { createTransport, type Transporter } from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: Transporter;

  constructor() {
    this.transporter = createTransport({
      host: process.env.MAIL_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.MAIL_PORT || '587'),
      secure: process.env.MAIL_SECURE === 'true',
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });
  }

  async sendResetCode(email: string, code: string, nom: string): Promise<void> {
    const html = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Code de réinitialisation EyesPay</title>
</head>
<body style="margin:0;padding:0;background:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;">

          <!-- Logo -->
          <tr>
            <td align="center" style="padding-bottom:32px;">
              <div style="display:inline-block;padding:12px 28px;background:linear-gradient(135deg,#6366f1,#8b5cf6);border-radius:16px;">
                <span style="color:#fff;font-size:22px;font-weight:600;letter-spacing:-0.5px;">👁 EyesPay</span>
              </div>
            </td>
          </tr>

          <!-- Card -->
          <tr>
            <td style="background:#1e293b;border-radius:20px;padding:40px 36px;border:1px solid #334155;">

              <p style="margin:0 0 8px;font-size:14px;color:#94a3b8;font-weight:300;">Bonjour <strong style="color:#e2e8f0;">${nom}</strong>,</p>
              <h1 style="margin:0 0 16px;font-size:24px;font-weight:500;color:#fff;line-height:1.3;">
                Réinitialisation de votre mot de passe
              </h1>
              <p style="margin:0 0 32px;font-size:15px;color:#94a3b8;font-weight:300;line-height:1.6;">
                Vous avez demandé à réinitialiser votre mot de passe EyesPay. Utilisez le code ci-dessous. Il expire dans <strong style="color:#e2e8f0;">15 minutes</strong>.
              </p>

              <!-- Code -->
              <div style="text-align:center;margin:0 0 32px;">
                <div style="display:inline-block;background:#0f172a;border:1px solid #6366f1;border-radius:16px;padding:20px 40px;">
                  <span style="font-size:40px;font-weight:600;letter-spacing:12px;color:#818cf8;">${code}</span>
                </div>
              </div>

              <p style="margin:0 0 12px;font-size:13px;color:#64748b;font-weight:300;line-height:1.6;">
                Si vous n'avez pas demandé cette réinitialisation, ignorez simplement cet email. Votre mot de passe reste inchangé.
              </p>

              <div style="border-top:1px solid #334155;margin-top:28px;padding-top:20px;">
                <p style="margin:0;font-size:12px;color:#475569;font-weight:300;">
                  © ${new Date().getFullYear()} EyesPay — Paiement mobile sécurisé
                </p>
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    const smtpConfigured =
      process.env.MAIL_USER &&
      process.env.MAIL_USER !== 'votre_email@gmail.com' &&
      process.env.MAIL_PASS &&
      process.env.MAIL_PASS !== 'votre_mot_de_passe_application';

    if (!smtpConfigured) {
      this.logger.warn(`[DEV] SMTP non configuré — code pour ${email}: ${code}`);
      return;
    }

    try {
      await this.transporter.sendMail({
        from: process.env.MAIL_FROM || 'EyesPay <noreply@eyespay.com>',
        to: email,
        subject: `${code} — Votre code EyesPay`,
        html,
      });
      this.logger.log(`Reset code sent to ${email}`);
    } catch (err) {
      this.logger.error(`Failed to send email to ${email}`, err);
    }
  }
}
