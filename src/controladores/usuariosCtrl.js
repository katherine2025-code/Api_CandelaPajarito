import db from '../db.js';
import bcrypt from 'bcryptjs';

// Obtener perfil de usuario (para el propio usuario)
const getProfile = async (req, res) => {
    try {
        const userId = req.user.userId;
        
        const [users] = await db.execute(`
            SELECT id, nombre, email, telefono, preferencias, rol, fecha_creacion
            FROM usuarios 
            WHERE id = ?
        `, [userId]);
        
        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            });
        }
        
        res.json({
            success: true,
            data: users[0]
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener perfil',
            error: error.message
        });
    }
};

// Actualizar perfil de usuario
const updateProfile = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { nombre, telefono, preferencias } = req.body;
        
        const [result] = await db.execute(`
            UPDATE usuarios 
            SET nombre = ?, telefono = ?, preferencias = ?
            WHERE id = ?
        `, [nombre, telefono, preferencias, userId]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            });
        }
        
        res.json({
            success: true,
            message: 'Perfil actualizado exitosamente'
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al actualizar perfil',
            error: error.message
        });
    }
};

// Cambiar contraseña
const changePassword = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { currentPassword, newPassword } = req.body;
        
        // Verificar contraseña actual
        const [users] = await db.execute(
            'SELECT contraseña FROM usuarios WHERE id = ?',
            [userId]
        );
        
        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Usuario no encontrado'
            });
        }
        
        const validPassword = await bcrypt.compare(currentPassword, users[0].contraseña);
        if (!validPassword) {
            return res.status(401).json({
                success: false,
                message: 'Contraseña actual incorrecta'
            });
        }
        
        // Hashear nueva contraseña
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        
        // Actualizar contraseña
        await db.execute(
            'UPDATE usuarios SET contraseña = ? WHERE id = ?',
            [hashedPassword, userId]
        );
        
        res.json({
            success: true,
            message: 'Contraseña actualizada exitosamente'
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al cambiar contraseña',
            error: error.message
        });
    }
};

export { getProfile, updateProfile, changePassword };