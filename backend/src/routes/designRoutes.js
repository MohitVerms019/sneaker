import { Router } from 'express';
import {
  listDesigns,
  getDesign,
  createDesign,
  updateDesign,
  deleteDesign,
} from '../controllers/designController.js';

const router = Router();

router.route('/').get(listDesigns).post(createDesign);
router.route('/:id').get(getDesign).put(updateDesign).delete(deleteDesign);

export default router;
