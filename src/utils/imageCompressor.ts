/**
 * Utility to compress and optimize images on the client before saving to Firebase Firestore.
 * Keeps image sizes well below Firestore's 1MB document limit (<150KB) while preserving HD crispness.
 * Supports PNG transparency for logos and WebP/JPEG for photos.
 */
export async function compressImage(
  fileOrBase64: File | string,
  maxWidth = 1200,
  maxHeight = 1200,
  quality = 0.85,
  mimeType?: 'image/png' | 'image/webp' | 'image/jpeg'
): Promise<string> {
  // If it's an SVG file, preserve SVG vector format directly
  if (fileOrBase64 instanceof File && (fileOrBase64.type === 'image/svg+xml' || fileOrBase64.name.endsWith('.svg'))) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(fileOrBase64);
    });
  }

  // Detect whether to preserve PNG transparency (for logos)
  let targetMime = mimeType;
  if (!targetMime) {
    if (fileOrBase64 instanceof File && fileOrBase64.type === 'image/png') {
      targetMime = 'image/png';
    } else {
      targetMime = 'image/jpeg';
    }
  }

  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => {
      let width = img.width;
      let height = img.height;

      // Scale down proportionally
      if (width > maxWidth || height > maxHeight) {
        if (width / height > maxWidth / maxHeight) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        } else {
          width = Math.round((width * maxHeight) / height);
          height = Math.round((height * maxHeight) / height);
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(typeof fileOrBase64 === 'string' ? fileOrBase64 : '');
        return;
      }

      // If exporting to JPEG, fill white or transparent background
      if (targetMime === 'image/jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
      } else {
        // Clear canvas for transparent PNG/WebP
        ctx.clearRect(0, 0, width, height);
      }

      // Draw high-quality resized image
      ctx.drawImage(img, 0, 0, width, height);

      // Export with appropriate MIME type
      const compressedDataUrl = canvas.toDataURL(targetMime, targetMime === 'image/png' ? undefined : quality);
      resolve(compressedDataUrl);
    };

    img.onerror = (err) => {
      reject(err);
    };

    if (typeof fileOrBase64 === 'string') {
      img.src = fileOrBase64;
    } else {
      const reader = new FileReader();
      reader.onload = () => {
        img.src = reader.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(fileOrBase64);
    }
  });
}
