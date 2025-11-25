export interface UploadedImage {
  file: File;
  previewUrl: string;
  base64: string;
}

export type TryOnState = 'idle' | 'loading' | 'success' | 'error';
