-- Create NotificationType enum
CREATE TYPE "NotificationType" AS ENUM ('INFO', 'ALERT', 'TRANSACTION', 'SYSTEM');

-- Create Notification table
CREATE TABLE "Notification" (
  "id" TEXT NOT NULL,
  "utilisateurId" TEXT NOT NULL,
  "type" "NotificationType" NOT NULL,
  "message" TEXT NOT NULL,
  "lue" BOOLEAN NOT NULL DEFAULT FALSE,
  "entiteId" TEXT NOT NULL,
  "dateEnvoi" TIMESTAMP(3) NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Notification_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "Notification_utilisateurId_fkey" FOREIGN KEY ("utilisateurId") REFERENCES "Utilisateur"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
