import { Router } from 'express';
import { listProgrammes } from '../controllers/projectsRead.js';

const router = Router();

router.get('/', listProgrammes);

export default router;