import express from 'express';
import { register, login, getProfile } from '../controladores/authCtrl.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

// RUTA TEMPORAL PARA DEBUG
router.post('/test-body', (req, res) => {
    console.log('=== DEBUG TEST BODY ===');
    console.log('Body:', req.body);
    console.log('Body type:', typeof req.body);
    console.log('Body keys:', Object.keys(req.body || {}));
    console.log('Content-Type header:', req.headers['content-type']);
    console.log('All headers:', req.headers);
    console.log('=== END DEBUG ===');
    
    res.json({
        success: true,
        message: "Test completed",
        bodyReceived: req.body,
        bodyType: typeof req.body,
        contentType: req.headers['content-type']
    });
});

// Rutas públicas
router.post('/register', register);
router.post('/login', login);

// Rutas protegidas
router.get('/profile', authenticateToken, getProfile);

export default router;