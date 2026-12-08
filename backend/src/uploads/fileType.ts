import { open } from 'node:fs/promises';

export type FileKind = 'jpg' | 'png' | 'zip' | null;

const JPEG_MAGIC = [0xff, 0xd8, 0xff];
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

// ZIP local file header, empty archive, or spanned archive.
// APK files are ZIP archives, so this covers both app file extensions.
function isZip(buffer: Buffer): boolean {
  return (
    buffer.length >= 4 &&
    buffer[0] === 0x50 &&
    buffer[1] === 0x4b &&
    (buffer[2] === 0x03 || buffer[2] === 0x05 || buffer[2] === 0x07) &&
    (buffer[3] === 0x04 || buffer[3] === 0x06 || buffer[3] === 0x08)
  );
}

/**
 * Detects the real file type from its content (magic bytes), never from the
 * extension or the declared Content-Type. Returns null when the content is
 * not a supported type, so a renamed `.txt` is rejected.
 */
export async function detectType(filePath: string): Promise<FileKind> {
  const handle = await open(filePath, 'r');
  try {
    const buffer = Buffer.alloc(8);
    const { bytesRead } = await handle.read(buffer, 0, 8, 0);
    const head = buffer.subarray(0, bytesRead);

    if (head.length >= 3 && head[0] === JPEG_MAGIC[0] && head[1] === JPEG_MAGIC[1] && head[2] === JPEG_MAGIC[2]) {
      return 'jpg';
    }
    if (head.length >= PNG_MAGIC.length && PNG_MAGIC.every((byte, index) => head[index] === byte)) {
      return 'png';
    }
    if (isZip(head)) {
      return 'zip';
    }
    return null;
  } finally {
    await handle.close();
  }
}
