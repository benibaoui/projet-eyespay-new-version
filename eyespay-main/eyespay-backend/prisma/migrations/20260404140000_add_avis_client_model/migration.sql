-- Create AvisClient table
CREATE TABLE "AvisClient" (
  "id" TEXT NOT NULL,
  "utilisateurId" TEXT NOT NULL,
  "boutiqueId" TEXT NOT NULL,
  "transactionId" TEXT NOT NULL,
  "note" INT NOT NULL,
  "commentaire" TEXT NOT NULL,
  "photo" TEXT NOT NULL,
  "video" TEXT NOT NULL,
  "verifie" BOOLEAN NOT NULL DEFAULT FALSE,
  "dateAvis" TIMESTAMP(3) NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AvisClient_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "AvisClient_utilisateurId_fkey" FOREIGN KEY ("utilisateurId") REFERENCES "Utilisateur"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "AvisClient_boutiqueId_fkey" FOREIGN KEY ("boutiqueId") REFERENCES "Boutique"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "AvisClient_transactionId_fkey" FOREIGN KEY ("transactionId") REFERENCES "Transaction"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
