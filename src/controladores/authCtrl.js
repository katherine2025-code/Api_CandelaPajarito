import db from '../db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Registro de usuario
const register = async (req, res) => {
    try {
        // 🛡️ VERIFICACIÓN DE BODY
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No se recibieron datos en el cuerpo de la solicitud',
                debug: { bodyReceived: req.body }
            });
        }

        const { nombre, email, password, telefono } = req.body;

        // 🛡️ VERIFICACIÓN DE CAMPOS REQUERIDOS
        if (!nombre || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Nombre, email y password son requeridos',
                received: { nombre: !!nombre, email: !!email, password: !!password }
            });
        }

        // Verificar si el usuario ya existe
        const [existingUser] = await db.execute(
            'SELECT * FROM usuarios WHERE email = ?', 
            [email]
        );

        if (existingUser.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'El usuario ya existe'
            });
        }

        // Hash de la contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insertar nuevo usuario
        const [result] = await db.execute(
            'INSERT INTO usuarios (nombre, email, contraseña, telefono, rol) VALUES (?, ?, ?, ?, ?)',
            [nombre, email, hashedPassword, telefono, 'cliente']
        );

        res.status(201).json({
            success: true,
            message: 'Usuario registrado exitosamente',
            userId: result.insertId
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error en el registro',
            error: error.message
        });
    }
};

// Login de usuario
const login = async (req, res) => {
    try {
          // 🛡️ VERIFICACIÓN DE BODY - AGREGA ESTO
        console.log('🔍 DEBUG login - Body recibido:', req.body);
        console.log('🔍 DEBUG login - Tipo:', typeof req.body);
        
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No se recibieron datos en el cuerpo de la solicitud',
                debug: { 
                    body: req.body,
                    bodyType: typeof req.body,
                    headers: req.headers 
                }
            });
        }

        const { email, password } = req.body;

         // VERIFICACIÓN DE CAMPOS REQUERIDOS
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email y password son requeridos',
                received: { email: !!email, password: !!password }
            });
        }

        // Buscar usuario
        const [users] = await db.execute(
            'SELECT * FROM usuarios WHERE email = ?', 
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Credenciales inválidas'
            });
        }

        const user = users[0];

        // Verificar contraseña
        const validPassword = await bcrypt.compare(password, user.contraseña);

        if (!validPassword) {
            return res.status(401).json({
                success: false,
                message: 'Credenciales inválidas'
            });
        }

        // Generar token JWT
        const token = jwt.sign(
            { 
                userId: user.id, 
                email: user.email, 
                rol: user.rol 
            },
            process.env.JWT_SECRET || 'secreto_temp',
            { expiresIn: '24h' }
        );

        res.json({
            success: true,
            message: 'Login exitoso',
            token,
            user: {
                id: user.id,
                nombre: user.nombre,
                email: user.email,
                rol: user.rol
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error en el login',
            error: error.message
        });
    }
};

// Obtener perfil de usuario
const getProfile = async (req, res) => {
    try {
        const userId = req.user.userId;

        const [users] = await db.execute(
            'SELECT id, nombre, email, telefono, preferencias, rol, fecha_creacion FROM usuarios WHERE id = ?',
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            });
        }

        res.json({
            success: true,
            user: users[0]
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener perfil',
            error: error.message
        });
    }
};

export { register, login, getProfile };