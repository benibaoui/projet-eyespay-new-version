-- CreateEnum
CREATE TYPE "StatutLitige" AS ENUM ('OUVERT', 'EN_INSTRUCTION', 'EN_ATTENTE', 'RESOLU_ACHETEUR', 'RESOLU_VENDEUR', 'FERME');

-- CreateEnum
CREATE TYPE "TypeDecision" AS ENUM ('REMBOURSER_ACHETEUR', 'LIBERER_VENDEUR', 'PARTAGE');

-- AlterTable
ALTER TABLE "AvisClient" ALTER COLUMN "updatedAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Message" ALTER COLUMN "updatedAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Notification" ALTER COLUMN "updatedAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Participation" ALTER COLUMN "updatedAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Publication" ALTER COLUMN "updatedAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Reunion" ALTER COLUMN "updatedAt" DROP DEFAULT;

-- CreateTable
CREATE TABLE "Litige" (
    "id" TEXT NOT NULL,
    "commandeId" TEXT NOT NULL,
    "acheteurId" TEXT NOT NULL,
    "vendeurId" TEXT NOT NULL,
    "montant" DECIMAL(15,2) NOT NULL,
    "motif" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "preuves" TEXT[],
    "statut" "StatutLitige" NOT NULL DEFAULT 'OUVERT',
    "decision" "TypeDecision",
    "noteAdmin" TEXT,
    "adminId" TEXT,
    "dateOuverture" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "dateResolution" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Litige_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MessageLitige" (
    "id" TEXT NOT NULL,
    "litigeId" TEXT NOT NULL,
    "auteurId" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "isAdmin" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MessageLitige_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Litige_commandeId_key" ON "Litige"("commandeId");

-- AddForeignKey
ALTER TABLE "Litige" ADD CONSTRAINT "Litige_commandeId_fkey" FOREIGN KEY ("commandeId") REFERENCES "Commande"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MessageLitige" ADD CONSTRAINT "MessageLitige_litigeId_fkey" FOREIGN KEY ("litigeId") REFERENCES "Litige"("id") ON DELETE CASCADE ON UPDATE CASCADE;
