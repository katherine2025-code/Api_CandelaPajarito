import express from 'express';
import { uploadProfileImage, uploadMenuImage } from '../controladores/uploadCtrl.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';
import { uploadSingle } from '../middlewares/uploadMiddleware.js';

const router = express.Router();

// Subir imagen de perfil de usuario
router.post('/profile', authenticateToken, uploadSingle('image'), uploadProfileImage);

// Subir imagen para menú (solo administradores)
router.post('/menu/:menuId', authenticateToken, uploadSingle('image'), uploadMenuImage);

export default router;