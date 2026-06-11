-- Create StatutParticipation enum
CREATE TYPE "StatutParticipation" AS ENUM ('EN_ATTENTE', 'PAYE', 'ANNULE');

-- Create Participation table
CREATE TABLE "Participation" (
  "id" TEXT NOT NULL,
  "reunionId" TEXT NOT NULL,
  "membreId" TEXT NOT NULL,
  "montantPaye" DECIMAL(15, 2) NOT NULL,
  "statut" "StatutParticipation" NOT NULL DEFAULT 'EN_ATTENTE',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Participation_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Participation_reunionId_fkey" FOREIGN KEY ("reunionId") REFERENCES "Reunion"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "Participation_membreId_fkey" FOREIGN KEY ("membreId") REFERENCES "Utilisateur"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
