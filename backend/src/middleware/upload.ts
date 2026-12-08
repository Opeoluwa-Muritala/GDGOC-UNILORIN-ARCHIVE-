import multer from 'multer';
import os from 'node:os';

export const upload = multer({
  dest: os.tmpdir(),
  limits: { fileSize: 50 * 1024 * 1024, files: 6 },
}).fields([
  { name: 'cover', maxCount: 1 },
  { name: 'images', maxCount: 4 },
  { name: 'appFile', maxCount: 1 },
]);