-- CreateEnum: TypeMessage
CREATE TYPE "TypeMessage" AS ENUM ('TEXTE', 'PAIEMENT_ENVOYE', 'DEMANDE_ARGENT', 'QR_CODE', 'IMAGE', 'VIDEO', 'VOCAL', 'SYSTEME');

-- AlterTable: Message — rendre contenu et mediaUrl optionnels, ajouter type/montant/transactionRef
ALTER TABLE "Message"
  ALTER COLUMN "contenu"  DROP NOT NULL,
  ALTER COLUMN "mediaUrl" DROP NOT NULL,
  ALTER COLUMN "dateEnvoi" SET DEFAULT now(),
  ADD COLUMN "type"           "TypeMessage" NOT NULL DEFAULT 'TEXTE',
  ADD COLUMN "montant"        DECIMAL(15,2),
  ADD COLUMN "transactionRef" TEXT;

-- AlterTable: AvisClient — rendre photo et video optionnels, ajouter tags
ALTER TABLE "AvisClient"
  ALTER COLUMN "photo" DROP NOT NULL,
  ALTER COLUMN "video" DROP NOT NULL,
  ADD COLUMN "tags" TEXT[] NOT NULL DEFAULT '{}';
