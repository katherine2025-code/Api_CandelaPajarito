import db from '../db.js';

// Obtener puntos del usuario
const getMyPuntos = async (req, res) => {
    try {
        const userId = req.user.userId;
        
        // Obtener puntos totales
        const [puntosTotal] = await db.execute(`
            SELECT 
                COALESCE(SUM(puntos_ganados), 0) as total_ganados,
                COALESCE(SUM(puntos_usados), 0) as total_usados,
                COALESCE(SUM(puntos_ganados), 0) - COALESCE(SUM(puntos_usados), 0) as puntos_actuales
            FROM puntos 
            WHERE usuario_id = ?
        `, [userId]);
        
        // Obtener historial de puntos
        const [historial] = await db.execute(`
            SELECT p.*, pe.total as pedido_total,
                   DATE_FORMAT(p.fecha, '%Y-%m-%d %H:%i') as fecha_formateada
            FROM puntos p
            LEFT JOIN pedidos pe ON p.pedido_id = pe.id
            WHERE p.usuario_id = ?
            ORDER BY p.fecha DESC
        `, [userId]);
        
        res.json({
            success: true,
            data: {
                resumen: puntosTotal[0],
                historial: historial
            }
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener puntos',
            error: error.message
        });
    }
};

// Obtener historial de canjes de puntos
const getCanjesPuntos = async (req, res) => {
    try {
        const userId = req.user.userId;
        
        const [canjes] = await db.execute(`
            SELECT pc.*, pe.total as pedido_total,
                   DATE_FORMAT(pc.fecha_canje, '%Y-%m-%d %H:%i') as fecha_formateada
            FROM puntos_canje pc
            LEFT JOIN pedidos pe ON pc.pedido_id = pe.id
            WHERE pc.usuario_id = ?
            ORDER BY pc.fecha_canje DESC
        `, [userId]);
        
        res.json({
            success: true,
            data: canjes,
            count: canjes.length
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener historial de canjes',
            error: error.message
        });
    }
};

// Canjear puntos por descuento
const canjearPuntos = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { puntos_a_canjear, pedido_id } = req.body;
        
        // Validar puntos a canjear
        if (!puntos_a_canjear || puntos_a_canjear <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Debe especificar una cantidad válida de puntos a canjear'
            });
        }
        
        // Verificar que el pedido existe y pertenece al usuario
        const [pedidos] = await db.execute(
            'SELECT * FROM pedidos WHERE id = ? AND usuario_id = ?',
            [pedido_id, userId]
        );
        
        if (pedidos.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Pedido no encontrado'
            });
        }
        
        // Verificar puntos disponibles
        const [puntosDisponibles] = await db.execute(`
            SELECT 
                COALESCE(SUM(puntos_ganados), 0) - COALESCE(SUM(puntos_usados), 0) as puntos_actuales
            FROM puntos 
            WHERE usuario_id = ?
        `, [userId]);
        
        const puntosActuales = puntosDisponibles[0].puntos_actuales;
        
        if (puntos_a_canjear > puntosActuales) {
            return res.status(400).json({
                success: false,
                message: `Puntos insuficientes. Tienes ${puntosActuales} puntos disponibles`
            });
        }
        
        // Calcular descuento (ejemplo: 10 puntos = $1 de descuento)
        const descuento = puntos_a_canjear / 10;
        
        // Registrar canje en una transacción
        const connection = await db.getConnection();
        await connection.beginTransaction();

        try {
            // Registrar el canje
            const [canjeResult] = await connection.execute(
                `INSERT INTO puntos_canje (usuario_id, pedido_id, puntos_canjeados, descuento_aplicado)
                 VALUES (?, ?, ?, ?)`,
                [userId, pedido_id, puntos_a_canjear, descuento]
            );
            
            // Actualizar puntos usados (buscamos un registro de puntos para este pedido)
            const [puntosPedido] = await connection.execute(
                'SELECT id FROM puntos WHERE usuario_id = ? AND pedido_id = ?',
                [userId, pedido_id]
            );
            
            if (puntosPedido.length > 0) {
                await connection.execute(
                    'UPDATE puntos SET puntos_usados = ? WHERE id = ?',
                    [puntos_a_canjear, puntosPedido[0].id]
                );
            } else {
                // Si no hay registro de puntos para este pedido, crear uno
                await connection.execute(
                    `INSERT INTO puntos (usuario_id, pedido_id, puntos_ganados, puntos_usados)
                     VALUES (?, ?, 0, ?)`,
                    [userId, pedido_id, puntos_a_canjear]
                );
            }
            
            await connection.commit();
            
            res.json({
                success: true,
                message: `Puntos canjeados exitosamente`,
                descuento_aplicado: descuento,
                puntos_canjeados: puntos_a_canjear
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
            message: 'Error al canjear puntos',
            error: error.message
        });
    }
};

export { getMyPuntos, getCanjesPuntos, canjearPuntos };