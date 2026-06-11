/*
  Warnings:

  - A unique constraint covering the columns `[utilisateurId]` on the table `Boutique` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Boutique" ADD COLUMN     "utilisateurId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Boutique_utilisateurId_key" ON "Boutique"("utilisateurId");

-- AddForeignKey
ALTER TABLE "Boutique" ADD CONSTRAINT "Boutique_utilisateurId_fkey" FOREIGN KEY ("utilisateurId") REFERENCES "Utilisateur"("id") ON DELETE CASCADE ON UPDATE CASCADE;
