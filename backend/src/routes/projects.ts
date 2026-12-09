import { Router } from 'express';
import { submitLimiter } from '../middleware/rateLimit.js';
import { upload } from '../middleware/upload.js';
import { createProject } from '../controllers/projects.js';
import { getProject, listProjects } from '../controllers/projectsRead.js';

const router = Router();

router.get('/', listProjects);
router.get('/:id', getProject);
router.post('/', submitLimiter, upload, createProject);

export default router;