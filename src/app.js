import express from 'express';
import cors from 'cors';
import { notFound, errorHandler } from './middlewares/error.middleware.js';
import authRoutes from './routes/auth.routes.js';
import productRoutes from './routes/product.routes.js';
import orderRoutes from './routes/order.routes.js';

const app = express();

app.use(cors());
app.use(express.json()); // read JSON request bodies.
app.get('/', (req, res) => {
  res.json({ message: 'API is working' });
});
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.use(notFound);
app.use(errorHandler); // must be last

export default app;
