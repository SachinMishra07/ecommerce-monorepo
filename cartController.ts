import { NextFunction, Request, Response } from 'express';
import { cartService } from '../services/cartService';

export const cartController = {
  getCart(req: Request, res: Response, next: NextFunction) {
    try {
      const cart = cartService.getCart(req.params.cartId);
      res.json(cart);
    } catch (err) {
      next(err);
    }
  },

  addItem(req: Request, res: Response, next: NextFunction) {
    try {
      const { productId, variantId, title, price, quantity } = req.body;
      if (
        typeof productId !== 'string' ||
        typeof variantId !== 'string' ||
        typeof title !== 'string' ||
        typeof price !== 'number' ||
        typeof quantity !== 'number' ||
        price < 0 ||
        quantity <= 0
      ) {
        res.status(400).json({ error: 'Invalid cart item payload' });
        return;
      }

      const cart = cartService.addItem(req.params.cartId, {
        productId,
        variantId,
        title,
        price,
        quantity
      });
      res.status(201).json(cart);
    } catch (err) {
      next(err);
    }
  },

  updateQuantity(req: Request, res: Response, next: NextFunction) {
    try {
      const { quantity } = req.body;
      if (typeof quantity !== 'number' || Number.isNaN(quantity)) {
        res.status(400).json({ error: 'Quantity must be a valid number' });
        return;
      }
      const cart = cartService.updateQuantity(req.params.cartId, req.params.itemId, quantity);
      res.json(cart);
    } catch (err) {
      next(err);
    }
  },

  removeItem(req: Request, res: Response, next: NextFunction) {
    try {
      const cart = cartService.removeItem(req.params.cartId, req.params.itemId);
      res.json(cart);
    } catch (err) {
      next(err);
    }
  }
};
