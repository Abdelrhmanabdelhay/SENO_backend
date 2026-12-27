import { Router } from 'express';
import * as c from '../controllers/product.controller.js';
import { protect, adminOnly } from '../middlewares/auth.middleware.js';
import upload from '../middlewares/upload.middleware.js';

const router = Router();

router.get('/', c.getAll);
router.get('/:id', c.getOne);
router.post('/', protect, adminOnly, upload.single('image'), c.create);
router.put('/:id', protect, adminOnly, upload.single('image'), c.update);
router.delete('/:id', protect, adminOnly, c.remove);

export default router;
