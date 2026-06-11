-- Create enum for Reunion status
CREATE TYPE "StatutReunion" AS ENUM ('INITIE', 'EN_COURS', 'CLOTURE');

-- Create Reunion table
CREATE TABLE "Reunion" (
  "id" TEXT NOT NULL,
  "adminId" TEXT NOT NULL,
  "nom" TEXT NOT NULL,
  "montantCible" DECIMAL(15, 2) NOT NULL,
  "montantCollecte" DECIMAL(15, 2) NOT NULL DEFAULT 0,
  "dateEcheance" TIMESTAMP(3) NOT NULL,
  "statut" "StatutReunion" NOT NULL DEFAULT 'INITIE',
  "membres" TEXT[] NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "Reunion_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Reunion_adminId_fkey" FOREIGN KEY ("adminId") REFERENCES "Utilisateur"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
