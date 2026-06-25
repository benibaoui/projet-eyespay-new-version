-- AlterTable: ajoute la colonne metaApp (JSON) pour stocker ui_mode, onboarding, etc.
ALTER TABLE "Utilisateur" ADD COLUMN IF NOT EXISTS "metaApp" JSONB;
