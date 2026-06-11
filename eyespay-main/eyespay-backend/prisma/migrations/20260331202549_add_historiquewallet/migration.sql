-- CreateEnum
CREATE TYPE "TypeOperation" AS ENUM ('DEPOT', 'RETRAIT', 'ENVOI', 'RECEPTION');

-- CreateTable
CREATE TABLE "HistoriqueWallet" (
    "id" TEXT NOT NULL,
    "walletId" TEXT NOT NULL,
    "typeOperation" "TypeOperation" NOT NULL,
    "montant" DECIMAL(15,2) NOT NULL,
    "soldeApres" DECIMAL(15,2) NOT NULL,
    "date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "HistoriqueWallet_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "HistoriqueWallet" ADD CONSTRAINT "HistoriqueWallet_walletId_fkey" FOREIGN KEY ("walletId") REFERENCES "Portefeuille"("id") ON DELETE CASCADE ON UPDATE CASCADE;
