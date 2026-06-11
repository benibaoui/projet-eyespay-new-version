-- Create Message table
CREATE TABLE "Message" (
  "id" TEXT NOT NULL,
  "expediteurId" TEXT NOT NULL,
  "destinataireId" TEXT NOT NULL,
  "contenu" TEXT NOT NULL,
  "mediaUrl" TEXT NOT NULL,
  "lu" BOOLEAN NOT NULL DEFAULT FALSE,
  "dateEnvoi" TIMESTAMP(3) NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "Message_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Message_expediteurId_fkey" FOREIGN KEY ("expediteurId") REFERENCES "Utilisateur"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT "Message_destinataireId_fkey" FOREIGN KEY ("destinataireId") REFERENCES "Utilisateur"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
