import { NextFunction, Request, Response } from 'express';
import { productService } from '../services/productService';

export const productController = {
  getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      res.json(productService.listProducts());
    } catch (err) {
      next(err);
    }
  },

  getBySlug(req: Request, res: Response, next: NextFunction) {
    try {
      const product = productService.findBySlug(req.params.slug);
      if (!product) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }
      res.json(product);
    } catch (err) {
      next(err);
    }
  }
};
