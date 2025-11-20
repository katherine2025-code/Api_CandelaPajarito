import db from '../db.js';

// Crear nueva reserva
const createReserva = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { mesa_id, fecha_reserva, num_personas, notas } = req.body;
        
        // Validar que la mesa existe y está disponible
        const [mesas] = await db.execute(
            'SELECT * FROM mesas WHERE id = ? AND disponible = 1',
            [mesa_id]
        );
        
        if (mesas.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Mesa no disponible o no existe'
            });
        }
        
        // Verificar que la mesa tiene capacidad suficiente
        if (num_personas > mesas[0].capacidad) {
            return res.status(400).json({
                success: false,
                message: `La mesa solo tiene capacidad para ${mesas[0].capacidad} personas`
            });
        }
        
        // Verificar que no hay reserva en la misma fecha y mesa
        const [existingReservas] = await db.execute(
            `SELECT * FROM reservas 
             WHERE mesa_id = ? AND fecha_reserva = ? 
             AND estado IN ('pendiente', 'confirmada')`,
            [mesa_id, fecha_reserva]
        );
        
        if (existingReservas.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'La mesa ya está reservada para esa fecha y hora'
            });
        }
        
        // Crear reserva
        const [result] = await db.execute(
            `INSERT INTO reservas (usuario_id, mesa_id, fecha_reserva, num_personas, notas, estado)
             VALUES (?, ?, ?, ?, ?, 'pendiente')`,
            [userId, mesa_id, fecha_reserva, num_personas, notas]
        );
        
        res.status(201).json({
            success: true,
            message: 'Reserva creada exitosamente',
            reservaId: result.insertId
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al crear reserva',
            error: error.message
        });
    }
};

// Obtener reservas del usuario
const getMyReservas = async (req, res) => {
    try {
        const userId = req.user.userId;
        
        const [reservas] = await db.execute(`
            SELECT r.*, m.numero as mesa_numero, m.capacidad
            FROM reservas r
            JOIN mesas m ON r.mesa_id = m.id
            WHERE r.usuario_id = ?
            ORDER BY r.fecha_reserva DESC
        `, [userId]);
        
        res.json({
            success: true,
            data: reservas,
            count: reservas.length
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener reservas',
            error: error.message
        });
    }
};

// Cancelar reserva
const cancelReserva = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { id } = req.params;
        
        const [result] = await db.execute(
            `UPDATE reservas SET estado = 'cancelada' 
             WHERE id = ? AND usuario_id = ? AND estado IN ('pendiente', 'confirmada')`,
            [id, userId]
        );
        
        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Reserva no encontrada o no se puede cancelar'
            });
        }
        
        res.json({
            success: true,
            message: 'Reserva cancelada exitosamente'
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al cancelar reserva',
            error: error.message
        });
    }
};

// Obtener mesas disponibles
const getMesasDisponibles = async (req, res) => {
    try {
        const { fecha, num_personas } = req.query;
        
        const [mesas] = await db.execute(`
            SELECT m.* 
            FROM mesas m
            WHERE m.disponible = 1 
            AND m.capacidad >= ?
            AND m.id NOT IN (
                SELECT mesa_id FROM reservas 
                WHERE fecha_reserva = ? 
                AND estado IN ('pendiente', 'confirmada')
            )
            ORDER BY m.capacidad
        `, [num_personas || 2, fecha]);
        
        res.json({
            success: true,
            data: mesas,
            count: mesas.length
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener mesas disponibles',
            error: error.message
        });
    }
};

export { createReserva, getMyReservas, cancelReserva, getMesasDisponibles };