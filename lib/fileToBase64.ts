export interface EncodedImage {
  mediaType: 'image/jpeg' | 'image/png' | 'image/webp' | 'image/gif';
  base64: string;
  previewUrl: string;
}

const SUPPORTED = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

export function fileToEncodedImage(file: File): Promise<EncodedImage> {
  return new Promise((resolve, reject) => {
    if (!SUPPORTED.has(file.type)) {
      reject(new Error(`Unsupported image type: ${file.type || 'unknown'}`));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file.'));
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.slice(result.indexOf(',') + 1);
      resolve({
        mediaType: file.type as EncodedImage['mediaType'],
        base64,
        previewUrl: result,
      });
    };
    reader.readAsDataURL(file);
  });
}
