import express from 'express';
import { 
    createPedido, 
    getMyPedidos, 
    getPedidoDetail, 
    cancelPedido 
} from '../controladores/pedidosCtrl.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Todas las rutas requieren autenticación
router.post('/', authenticateToken, createPedido);
router.get('/', authenticateToken, getMyPedidos);
router.get('/:id', authenticateToken, getPedidoDetail);
router.put('/cancelar/:id', authenticateToken, cancelPedido);

export default router;