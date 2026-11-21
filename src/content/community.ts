export interface Member {
  name: string;
  role: string;
  division: string;
  period: string;
  photo: string;
  alt: string;
}

export interface GalleryPhoto {
  title: string;
  caption: string;
  photo: string;
  alt: string;
}

// Foto dan identitas ditambahkan setelah pengurus mengonfirmasi izin publikasi.
export const members: Member[] = [];
export const galleryPhotos: GalleryPhoto[] = [];
