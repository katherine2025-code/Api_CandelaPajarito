import express from 'express';
import { getMenus, getMenuById, getMenusByCategoria, getCategorias } from '../controladores/menusCtrl.js';

const router = express.Router();

// Rutas públicas de menús
router.get('/', getMenus);
router.get('/categorias', getCategorias);
router.get('/categoria/:categoriaId', getMenusByCategoria);
router.get('/:id', getMenuById);

export default router;