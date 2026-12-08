export function getPhotoActionLabel(
  uploading: boolean,
  hasPhoto: boolean,
): string {
  if (uploading) return 'Menyimpan Foto...'
  return hasPhoto ? 'Ganti Foto Alat' : 'Unggah Foto Alat'
}
