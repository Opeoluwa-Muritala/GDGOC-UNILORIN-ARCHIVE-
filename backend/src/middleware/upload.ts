import multer from 'multer';
import os from 'node:os';

export const upload = multer({
  dest: os.tmpdir(),
  // Hard cap per file. Images are checked again at 5 MB in the controller
  // (422); app files may use the full 100 MB allowed by the Pre-PRD.
  limits: { fileSize: 100 * 1024 * 1024, files: 6 },
}).fields([
  { name: 'cover', maxCount: 1 },
  { name: 'images', maxCount: 4 },
  { name: 'appFile', maxCount: 1 },
]);