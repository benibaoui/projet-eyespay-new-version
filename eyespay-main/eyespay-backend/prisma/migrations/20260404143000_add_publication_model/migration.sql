-- Create PublicationType enum
CREATE TYPE "PublicationType" AS ENUM ('TEXTE', 'IMAGE', 'VIDEO', 'AUTRE');

-- Create Publication table
CREATE TABLE "Publication" (
  "id" TEXT NOT NULL,
  "auteurId" TEXT NOT NULL,
  "avisClientId" TEXT NOT NULL,
  "type" "PublicationType" NOT NULL,
  "contenu" TEXT NOT NULL,
  "mediaUrl" TEXT NOT NULL,
  "liensPreuve" BOOLEAN NOT NULL DEFAULT FALSE,
  "nbJaimes" INTEGER NOT NULL DEFAULT 0,
  "nbCommentaires" INTEGER NOT NULL DEFAULT 0,
  "nbPartages" INTEGER NOT NULL DEFAULT 0,
  "datePublication" TIMESTAMP(3) NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Publication_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Publication_auteurId_fkey" FOREIGN KEY ("auteurId") REFERENCES "Utilisateur"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "Publication_avisClientId_fkey" FOREIGN KEY ("avisClientId") REFERENCES "AvisClient"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
