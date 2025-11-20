import express from 'express';
import { 
    getMyPuntos, 
    getCanjesPuntos, 
    canjearPuntos 
} from '../controladores/puntosCtrl.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Todas las rutas requieren autenticación
router.get('/', authenticateToken, getMyPuntos);
router.get('/canjes', authenticateToken, getCanjesPuntos);
router.post('/canjear', authenticateToken, canjearPuntos);

export default router;