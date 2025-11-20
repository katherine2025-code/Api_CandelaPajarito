import db from '../db.js';

// Obtener todos los menús con información de categoría
const getMenus = async (req, res) => {
    try {
        const [menus] = await db.execute(`
            SELECT m.id, m.nombre, m.descripcion, m.precio, m.imagen_url,
                   m.disponible, m.categoria_id, cm.nombre as categoria_nombre
            FROM menus m
            LEFT JOIN categorias_menu cm ON m.categoria_id = cm.id
            WHERE m.disponible = 1
            ORDER BY cm.nombre, m.nombre
        `);
        
        res.json({
            success: true,
            data: menus,
            count: menus.length
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener menús',
            error: error.message
        });
    }
};

// Obtener menú por ID
const getMenuById = async (req, res) => {
    try {
        const { id } = req.params;
        
        const [menus] = await db.execute(`
            SELECT m.id, m.nombre, m.descripcion, m.precio, m.imagen_url,
                   m.disponible, m.categoria_id, cm.nombre as categoria_nombre
            FROM menus m
            LEFT JOIN categorias_menu cm ON m.categoria_id = cm.id
            WHERE m.id = ?
        `, [id]);
        
        if (menus.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Menú no encontrado'
            });
        }
        
        res.json({
            success: true,
            data: menus[0]
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener menú',
            error: error.message
        });
    }
};

// Obtener menús por categoría
const getMenusByCategoria = async (req, res) => {
    try {
        const { categoriaId } = req.params;
        
        const [menus] = await db.execute(`
            SELECT m.id, m.nombre, m.descripcion, m.precio, m.imagen_url,
                   m.disponible, m.categoria_id, cm.nombre as categoria_nombre
            FROM menus m
            LEFT JOIN categorias_menu cm ON m.categoria_id = cm.id
            WHERE m.categoria_id = ? AND m.disponible = 1
            ORDER BY m.nombre
        `, [categoriaId]);
        
        res.json({
            success: true,
            data: menus,
            count: menus.length
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener menús por categoría',
            error: error.message
        });
    }
};

// Obtener todas las categorías
const getCategorias = async (req, res) => {
    try {
        const [categorias] = await db.execute(`
            SELECT id, nombre, descripcion 
            FROM categorias_menu 
            ORDER BY nombre
        `);
        
        res.json({
            success: true,
            data: categorias,
            count: categorias.length
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error al obtener categorías',
            error: error.message
        });
    }
};

export { getMenus, getMenuById, getMenusByCategoria, getCategorias };