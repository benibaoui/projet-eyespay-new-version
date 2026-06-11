/*
  Warnings:

  - The `typeCompte` column on the `Utilisateur` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `statut` column on the `Utilisateur` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- CreateEnum
CREATE TYPE "TypeCompte" AS ENUM ('CLIENT', 'VENDEUR');

-- CreateEnum
CREATE TYPE "StatutCompte" AS ENUM ('ACTIF', 'SUSPENDU');

-- AlterTable
ALTER TABLE "Utilisateur" DROP COLUMN "typeCompte",
ADD COLUMN     "typeCompte" "TypeCompte" NOT NULL DEFAULT 'CLIENT',
DROP COLUMN "statut",
ADD COLUMN     "statut" "StatutCompte" NOT NULL DEFAULT 'ACTIF';

-- CreateTable
CREATE TABLE "Portefeuille" (
    "id" TEXT NOT NULL,
    "utilisateurId" TEXT NOT NULL,
    "solde" DECIMAL(15,2) NOT NULL DEFAULT 0,
    "devise" TEXT NOT NULL DEFAULT 'XOF',
    "plafondEnvoi" DECIMAL(15,2) NOT NULL DEFAULT 500000,
    "plafondRetrait" DECIMAL(15,2) NOT NULL DEFAULT 200000,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Portefeuille_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Portefeuille_utilisateurId_key" ON "Portefeuille"("utilisateurId");

-- AddForeignKey
ALTER TABLE "Portefeuille" ADD CONSTRAINT "Portefeuille_utilisateurId_fkey" FOREIGN KEY ("utilisateurId") REFERENCES "Utilisateur"("id") ON DELETE CASCADE ON UPDATE CASCADE;
