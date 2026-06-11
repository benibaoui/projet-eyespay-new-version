import { BadRequestException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

// Sauvegarde un data-URL base64 (image/vidéo) dans /uploads/<dossier>
// et renvoie le chemin public servi par /uploads. Si la valeur n'est pas
// un data-URL (ex: déjà une URL ou null), elle est renvoyée telle quelle.
export function saveBase64(
  value: string | null | undefined,
  dossier: string,
  prefixe = 'file',
): string | null {
  if (!value) return null;
  if (!value.startsWith('data:')) return value; // déjà une URL/chemin

  const matches = value.match(/^data:([A-Za-z-+/]+);base64,(.+)$/);
  if (!matches) throw new BadRequestException('Format de fichier invalide');

  const mimeType = matches[1];
  const base64Data = matches[2];
  const buffer = Buffer.from(base64Data, 'base64');

  const uploadDir = path.join(process.cwd(), 'uploads', dossier);
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  let extension = 'bin';
  if (mimeType.startsWith('image/') || mimeType.startsWith('video/')) {
    extension = mimeType.split('/')[1];
  }

  const fileName = `${Date.now()}-${Math.round(Math.random() * 1e6)}-${prefixe}.${extension}`;
  fs.writeFileSync(path.join(uploadDir, fileName), buffer);
  return `/uploads/${dossier}/${fileName}`;
}
