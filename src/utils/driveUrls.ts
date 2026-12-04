/**
 * Centralised Google Drive URL helpers.
 * Eliminates repeated URL template strings scattered across the codebase.
 */

/** Direct-download URL for a Drive file. */
export function getDownloadUrl(fileId: string): string {
  return `https://drive.google.com/uc?export=download&id=${fileId}`;
}

/** Streaming/preview URL for embedding a Drive file in an iframe. */
export function getPreviewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/preview`;
}

/** Human-viewable link to a Drive file or folder. */
export function getViewUrl(fileId: string, isFolder = false): string {
  if (isFolder) {
    return `https://drive.google.com/drive/folders/${fileId}`;
  }
  return `https://drive.google.com/file/d/${fileId}/view?usp=drivesdk`;
}
