import { Router } from 'express';
import { cartController } from '../controllers/cartController';

const router = Router();

router.get('/:cartId', cartController.getCart);
router.post('/:cartId/items', cartController.addItem);
router.patch('/:cartId/items/:itemId', cartController.updateQuantity);
router.delete('/:cartId/items/:itemId', cartController.removeItem);

export default router;
