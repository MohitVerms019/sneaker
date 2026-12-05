import { Router } from 'express';
import { listSneakers, getSneaker } from '../controllers/sneakerController.js';

const router = Router();

router.get('/', listSneakers);
router.get('/:id', getSneaker);

export default router;
