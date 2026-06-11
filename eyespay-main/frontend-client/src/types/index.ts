// Types alignés sur le schéma Prisma du backend EyesPay
// (cf. eyespay-backend/prisma/schema.prisma)

export type TypeCompte = 'CLIENT' | 'VENDEUR' | 'ADMIN';
export type StatutCompte = 'ACTIF' | 'SUSPENDU';
export type TypeDocument = 'CNI' | 'PASSEPORT' | 'PERMIS';
export type StatutKyc = 'EN_ATTENTE' | 'VALIDE' | 'REJETE';
export type StatutBoutique = 'ACTIF' | 'INACTIF';

export interface Utilisateur {
  id: string;
  nom: string;
  email: string;
  telephone: string;
  photoProfil?: string | null;
  typeCompte: TypeCompte;
  statut: StatutCompte;
  createdAt: string;
  updatedAt: string;
  portefeuille?: Portefeuille;
}

export interface KYC {
  id: string;
  utilisateurId: string;
  typeDocument: TypeDocument;
  photoDocument: string;
  selfieVideo: string;
  statut: StatutKyc;
  dateVerif: string;
}

export interface Portefeuille {
  id: string;
  utilisateurId: string;
  solde: string; // Decimal -> string
  devise: string;
  plafondEnvoi: string;
  totalEnvoiMois: string;
}

export interface Boutique {
  id: string;
  nomBoutique: string;
  adresse: string;
  categorie: string;
  photoProfil: string;
  photoCouverture: string;
  badges: string[];
  noteGlobale: number;
  statut: StatutBoutique;
}

// --- DTOs envoyés au backend ---
export interface RegisterPayload {
  nom: string;
  email: string;
  telephone: string; // 9 chiffres exactement
  motDePasse: string; // 8 caractères min
  typeCompte: TypeCompte;
}

export interface LoginPayload {
  email: string;
  motDePasse: string;
}

export interface AuthResponse {
  user: Utilisateur;
  token: string;
}
