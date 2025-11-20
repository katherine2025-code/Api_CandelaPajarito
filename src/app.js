import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { conmysql} from './db.js';

// Importar las rutas de la API_CANDELA
import authRoutes from './routes/auth.Routes.js';
import menusRoutes from './routes/menus.routes.js';
import usuariosRoutes from './routes/usuarios.routes.js';
import reservasRoutes from './routes/reservas.routes.js';
import pedidosRoutes from './routes/pedidos.routes.js';
import puntosRoutes from './routes/puntos.routes.js'; 
import uploadRoutes from './routes/upload.routes.js';

import { authenticateToken } from './middlewares/authMiddleware.js';

// Definir los módulos de entrada
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Definir los permisos CORS
const corsOptions = {
    origin: '*', // La dirección del dominio del servidor
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true
};

const app = express();
app.use(cors(corsOptions));
app.use(express.json()); // Interpretar objetos JSON
app.use(express.urlencoded({ extended: true })); // Para recibir datos de formularios

// Servir archivos estáticos (si necesitas imágenes de menús)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ruta de debug para la base de datos
app.get('/debug-db', async (req, res) => {
    try {
        const db = await import('./db.js');
        const [result] = await db.default.execute('SELECT DATABASE() as db, NOW() as time');
        res.json({
            success: true,
            connection: {
                database: result[0].db,
                server_time: result[0].time,
                host: process.env.BD_HOST,
                user: process.env.BD_USER,
                status: 'Conectado correctamente a Clever Cloud'
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message,
            credentials: {
                host: process.env.DB_HOST,
                database: process.env.DB_NAME,
                user: process.env.DB_USER,
                status: 'Error de conexión'
            }
        });
    }
});

// Ruta básica de la API
app.get('/', (req, res) => {
    res.json({ 
        message: '🚀 API La Candela de Pajarito funcionando!',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            usuarios: '/api/usuarios',
            menus: '/api/menus', 
            reservas: '/api/reservas',
            pedidos: '/api/pedidos',
            puntos: '/api/puntos'
        }
    });
});

// Rutas públicas (sin autenticación)
app.use('/api/auth', authRoutes);
app.use('/api/menus', menusRoutes);
app.use('/api/reservas', reservasRoutes);
app.use('/api/upload', uploadRoutes);


// Rutas protegidas (con autenticación)
app.use('/api/usuarios', authenticateToken, usuariosRoutes);
app.use('/api/pedidos', authenticateToken, pedidosRoutes);
app.use('/api/puntos', authenticateToken, puntosRoutes); 

// Manejo de endpoints no encontrados
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint no encontrado'
    });
});

// Manejo de errores global
app.use((error, req, res, next) => {
    console.error('Error global:', error);
    res.status(500).json({
        success: false,
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : 'Ocurrió un error'
    });
});

export default app;