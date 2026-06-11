export class CreateKycDto {
  utilisateurId: string;
  typeDocument: 'CNI' | 'PASSEPORT' | 'PERMIS';
  photoDocument: string;
  selfieVideo: string;
}
