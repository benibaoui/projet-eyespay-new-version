/*
  Warnings:

  - A unique constraint covering the columns `[identifiantEyespay]` on the table `Utilisateur` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterEnum
ALTER TYPE "TypeMessage" ADD VALUE 'LOCALISATION';

-- AlterTable
ALTER TABLE "Boutique" ADD COLUMN     "description" TEXT,
ADD COLUMN     "hue" INTEGER,
ADD COLUMN     "verifie" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "Produit" ADD COLUMN     "hue" INTEGER,
ADD COLUMN     "photo" TEXT;

-- AlterTable
ALTER TABLE "Utilisateur" ADD COLUMN     "derniereConnexion" TIMESTAMP(3),
ADD COLUMN     "identifiantEyespay" TEXT;

-- CreateTable
CREATE TABLE "LikeAvis" (
    "id" TEXT NOT NULL,
    "avisId" TEXT NOT NULL,
    "utilisateurId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LikeAvis_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CommentaireAvis" (
    "id" TEXT NOT NULL,
    "avisId" TEXT NOT NULL,
    "utilisateurId" TEXT NOT NULL,
    "contenu" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CommentaireAvis_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "LikeAvis_avisId_utilisateurId_key" ON "LikeAvis"("avisId", "utilisateurId");

-- CreateIndex
CREATE UNIQUE INDEX "Utilisateur_identifiantEyespay_key" ON "Utilisateur"("identifiantEyespay");

-- AddForeignKey
ALTER TABLE "LikeAvis" ADD CONSTRAINT "LikeAvis_avisId_fkey" FOREIGN KEY ("avisId") REFERENCES "AvisClient"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LikeAvis" ADD CONSTRAINT "LikeAvis_utilisateurId_fkey" FOREIGN KEY ("utilisateurId") REFERENCES "Utilisateur"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CommentaireAvis" ADD CONSTRAINT "CommentaireAvis_avisId_fkey" FOREIGN KEY ("avisId") REFERENCES "AvisClient"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CommentaireAvis" ADD CONSTRAINT "CommentaireAvis_utilisateurId_fkey" FOREIGN KEY ("utilisateurId") REFERENCES "Utilisateur"("id") ON DELETE CASCADE ON UPDATE CASCADE;
