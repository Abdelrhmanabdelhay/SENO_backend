import { Router } from 'express';
import { create, getMine } from '../controllers/order.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = Router();

router.use(protect); // every order route needs login
router.post('/', create);
router.get('/my', getMine);

export default router;
