import express from 'express';
import { 
    createReserva, 
    getMyReservas, 
    cancelReserva, 
    getMesasDisponibles 
} from '../controladores/reservasCtrl.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Rutas públicas
router.get('/mesas-disponibles', getMesasDisponibles);

// Rutas protegidas
router.post('/', authenticateToken, createReserva);
router.get('/mis-reservas', authenticateToken, getMyReservas);
router.put('/cancelar/:id', authenticateToken, cancelReserva);

export default router;