-- CreateEnum
CREATE TYPE "TypeTransaction" AS ENUM ('ENVOI', 'PAIEMENT');

-- CreateEnum
CREATE TYPE "StatutTransaction" AS ENUM ('INITIE', 'CONFIRME', 'ANNULE');

-- CreateTable
CREATE TABLE "Transaction" (
    "id" TEXT NOT NULL,
    "envoyeurId" TEXT NOT NULL,
    "recepteurId" TEXT NOT NULL,
    "montant" DECIMAL(15,2) NOT NULL,
    "frais" DECIMAL(15,2) NOT NULL DEFAULT 0,
    "statut" "StatutTransaction" NOT NULL DEFAULT 'INITIE',
    "type" "TypeTransaction" NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "nouveauSolde" DECIMAL(15,2) NOT NULL,

    CONSTRAINT "Transaction_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Transaction" ADD CONSTRAINT "Transaction_envoyeurId_fkey" FOREIGN KEY ("envoyeurId") REFERENCES "Portefeuille"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Transaction" ADD CONSTRAINT "Transaction_recepteurId_fkey" FOREIGN KEY ("recepteurId") REFERENCES "Portefeuille"("id") ON DELETE CASCADE ON UPDATE CASCADE;
