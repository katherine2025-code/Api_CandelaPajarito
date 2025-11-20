import db from '../db.js';

// Crear nuevo pedido
const createPedido = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { items, reserva_id, promocion_id } = req.body; // items: [{menu_id, cantidad}]
        
        // Validar que hay items
        if (!items || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'El pedido debe contener al menos un item'
            });
        }

        // Verificar que los menús existen y están disponibles
        const menuIds = items.map(item => item.menu_id);
        const placeholders = menuIds.map(() => '?').join(',');
        
        const [menus] = await db.execute(
            `SELECT id, nombre, precio, disponible FROM menus WHERE id IN (${placeholders})`,
            menuIds
        );

        // Verificar disponibilidad
        const unavailableMenus = menus.filter(menu => !menu.disponible);
        if (unavailableMenus.length > 0) {
            return res.status(400).json({
                success: false,
                message: `Los siguientes menús no están disponibles: ${unavailableMenus.map(m => m.nombre).join(', ')}`
            });
        }

        // Calcular total
        let total = 0;
        const detalles = items.map(item => {
            const menu = menus.find(m => m.id === item.menu_id);
            const subtotal = menu.precio * item.cantidad;
            total += subtotal;
            return {
                menu_id: item.menu_id,
                cantidad: item.cantidad,
                precio_unitario: menu.precio,
                subtotal: subtotal
            };
        });

        // Crear pedido en una transacción
        const connection = await db.getConnection();
        await connection.beginTransaction();

        try {
            // Insertar pedido
            const [pedidoResult] = await connection.execute(
                `INSERT INTO pedidos (usuario_id, reserva_id, total, estado, promocion_id)
                 VALUES (?, ?, ?, 'pendiente', ?)`,
                [userId, reserva_id || null, total, promocion_id || null]
            );

            const pedidoId = pedidoResult.insertId;

            // Insertar detalles del pedido
            for (const detalle of detalles) {
                await connection.execute(
                    `INSERT INTO detalles_pedido (pedido_id, menu_id, cantidad, precio_unitario)
                     VALUES (?, ?, ?, ?)`,
                    [pedidoId, detalle.menu_id, detalle.cantidad, detalle.precio_unitario]
                );
            }

            await connection.commit();

            res.status(201).json({
                success: true,
                message: 'Pedido creado exitosamente',
                pedidoId: pedidoId,
                total: total,
                items: detalles.length
            });

        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al crear pedido',
            error: error.message
        });
    }
};

// Obtener pedidos del usuario
const getMyPedidos = async (req, res) => {
    try {
        const userId = req.user.userId;
        
        const [pedidos] = await db.execute(`
            SELECT p.*, 
                   COUNT(dp.id) as num_items,
                   r.fecha_reserva
            FROM pedidos p
            LEFT JOIN detalles_pedido dp ON p.id = dp.pedido_id
            LEFT JOIN reservas r ON p.reserva_id = r.id
            WHERE p.usuario_id = ?
            GROUP BY p.id
            ORDER BY p.fecha_pedido DESC
        `, [userId]);
        
        res.json({
            success: true,
            data: pedidos,
            count: pedidos.length
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener pedidos',
            error: error.message
        });
    }
};

// Obtener detalle de un pedido específico
const getPedidoDetail = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { id } = req.params;
        
        // Obtener información del pedido
        const [pedidos] = await db.execute(`
            SELECT p.*, r.fecha_reserva, r.num_personas
            FROM pedidos p
            LEFT JOIN reservas r ON p.reserva_id = r.id
            WHERE p.id = ? AND p.usuario_id = ?
        `, [id, userId]);
        
        if (pedidos.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Pedido no encontrado'
            });
        }
        
        // Obtener items del pedido
        const [items] = await db.execute(`
            SELECT dp.*, m.nombre as menu_nombre, m.descripcion as menu_descripcion
            FROM detalles_pedido dp
            JOIN menus m ON dp.menu_id = m.id
            WHERE dp.pedido_id = ?
        `, [id]);
        
        res.json({
            success: true,
            data: {
                ...pedidos[0],
                items: items
            }
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener detalle del pedido',
            error: error.message
        });
    }
};

// Cancelar pedido (solo si está pendiente)
const cancelPedido = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { id } = req.params;
        
        const [result] = await db.execute(
            `UPDATE pedidos SET estado = 'cancelado' 
             WHERE id = ? AND usuario_id = ? AND estado = 'pendiente'`,
            [id, userId]
        );
        
        if (result.affectedRows === 0) {
            return res.status(400).json({
                success: false,
                message: 'No se puede cancelar el pedido (ya está en proceso o completado)'
            });
        }
        
        res.json({
            success: true,
            message: 'Pedido cancelado exitosamente'
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al cancelar pedido',
            error: error.message
        });
    }
};

export { createPedido, getMyPedidos, getPedidoDetail, cancelPedido };