/*
  Warnings:

  - You are about to drop the column `plafondRetrait` on the `Portefeuille` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "StatutBoutique" AS ENUM ('ACTIF', 'INACTIF');

-- CreateEnum
CREATE TYPE "TypeDocument" AS ENUM ('CNI', 'PASSEPORT', 'PERMIS');

-- CreateEnum
CREATE TYPE "StatutKyc" AS ENUM ('EN_ATTENTE', 'VALIDE', 'REJETE');

-- CreateEnum
CREATE TYPE "StatutEscrow" AS ENUM ('INITIE', 'CONFIRME', 'REMBOURSE');

-- AlterTable
ALTER TABLE "Portefeuille" DROP COLUMN "plafondRetrait",
ADD COLUMN     "resetMoisDate" TIMESTAMP(3),
ADD COLUMN     "totalEnvoiMois" DECIMAL(15,2) NOT NULL DEFAULT 0,
ALTER COLUMN "plafondEnvoi" SET DEFAULT 200000;

-- CreateTable
CREATE TABLE "KYC" (
    "id" TEXT NOT NULL,
    "utilisateurId" TEXT NOT NULL,
    "typeDocument" "TypeDocument" NOT NULL,
    "photoDocument" TEXT NOT NULL,
    "selfieVideo" TEXT NOT NULL,
    "statut" "StatutKyc" NOT NULL DEFAULT 'EN_ATTENTE',
    "dateVerif" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "KYC_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Boutique" (
    "id" TEXT NOT NULL,
    "proprietaireId" TEXT NOT NULL,
    "nomBoutique" TEXT NOT NULL,
    "adresse" TEXT NOT NULL,
    "categorie" TEXT NOT NULL,
    "photoProfil" TEXT NOT NULL,
    "photoCouverture" TEXT NOT NULL,
    "badges" TEXT[],
    "noteGlobale" DOUBLE PRECISION NOT NULL,
    "statut" "StatutBoutique" NOT NULL,
    "qrCode" TEXT,

    CONSTRAINT "Boutique_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Produit" (
    "id" TEXT NOT NULL,
    "boutiqueId" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "prix" DECIMAL(15,2) NOT NULL,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "categorie" TEXT NOT NULL,

    CONSTRAINT "Produit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Commande" (
    "id" TEXT NOT NULL,
    "acheteurId" TEXT NOT NULL,
    "vendeurId" TEXT NOT NULL,
    "montantTotal" DECIMAL(15,2) NOT NULL,
    "statutEscrow" "StatutEscrow" NOT NULL DEFAULT 'INITIE',
    "dateCommande" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dateLivraison" TIMESTAMP(3),
    "adresseLivraison" TEXT NOT NULL,

    CONSTRAINT "Commande_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LigneTransaction" (
    "id" TEXT NOT NULL,
    "transactionId" TEXT NOT NULL,
    "produitId" TEXT NOT NULL,
    "quantite" INTEGER NOT NULL,
    "prixUnitaire" DECIMAL(15,2) NOT NULL,
    "sousTotal" DECIMAL(15,2) NOT NULL,

    CONSTRAINT "LigneTransaction_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "KYC_utilisateurId_key" ON "KYC"("utilisateurId");

-- AddForeignKey
ALTER TABLE "KYC" ADD CONSTRAINT "KYC_utilisateurId_fkey" FOREIGN KEY ("utilisateurId") REFERENCES "Utilisateur"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Boutique" ADD CONSTRAINT "Boutique_proprietaireId_fkey" FOREIGN KEY ("proprietaireId") REFERENCES "Utilisateur"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Produit" ADD CONSTRAINT "Produit_boutiqueId_fkey" FOREIGN KEY ("boutiqueId") REFERENCES "Boutique"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LigneTransaction" ADD CONSTRAINT "LigneTransaction_transactionId_fkey" FOREIGN KEY ("transactionId") REFERENCES "Transaction"("id") ON DELETE CASCADE ON UPDATE CASCADE;
