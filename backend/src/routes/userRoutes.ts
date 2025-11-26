import { Router } from 'express';
import { UserController } from '@/controllers/userController';
import { authenticateToken } from '@/middlewares/auth';
import { validateUserUpdate } from '@/middlewares/validation';

const router = Router();


router.put('/profile', authenticateToken, validateUserUpdate, UserController.updateProfile);


router.delete('/account', authenticateToken, UserController.deleteAccount);

export default router;
