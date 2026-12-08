import { Router } from 'express';
import { productController } from '../controllers/productController';

const router = Router();

router.get('/', productController.getAll);
router.get('/:slug', productController.getBySlug);

export default router;
