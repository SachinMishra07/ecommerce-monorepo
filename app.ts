import cors from 'cors';
import express from 'express';
import { env } from './config/env';
import healthRoutes from './routes/healthRoutes';
import productRoutes from './routes/productRoutes';
import cartRoutes from './routes/cartRoutes';
import { errorHandler } from './middleware/errorHandler';

const app = express();

app.use(cors({ origin: env.storefrontUrl }));
app.use(express.json());

app.use('/api/health', healthRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);

app.use(errorHandler);

export default app;
