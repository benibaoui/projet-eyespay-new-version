-- CreateEnum
CREATE TYPE "StatutDepotNaboo" AS ENUM ('EN_ATTENTE', 'CONFIRME', 'ECHOUE');

-- AlterTable
ALTER TABLE "AvisClient" ALTER COLUMN "tags" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Utilisateur" ADD COLUMN     "provider" TEXT;

-- CreateTable
CREATE TABLE "PasswordResetToken" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "used" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PasswordResetToken_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DepotNaboo" (
    "id" TEXT NOT NULL,
    "walletId" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "montant" DECIMAL(15,2) NOT NULL,
    "methode" TEXT NOT NULL,
    "statut" "StatutDepotNaboo" NOT NULL DEFAULT 'EN_ATTENTE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DepotNaboo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "PasswordResetToken_email_idx" ON "PasswordResetToken"("email");

-- CreateIndex
CREATE UNIQUE INDEX "DepotNaboo_orderId_key" ON "DepotNaboo"("orderId");

-- AddForeignKey
ALTER TABLE "DepotNaboo" ADD CONSTRAINT "DepotNaboo_walletId_fkey" FOREIGN KEY ("walletId") REFERENCES "Portefeuille"("id") ON DELETE CASCADE ON UPDATE CASCADE;
