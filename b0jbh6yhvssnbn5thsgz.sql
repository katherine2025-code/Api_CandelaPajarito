-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Servidor: b0jbh6yhvssnbn5thsgz-mysql.services.clever-cloud.com:3306
-- Tiempo de generación: 14-11-2025 a las 14:28:35
-- Versión del servidor: 8.0.22-13
-- Versión de PHP: 8.2.29

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `b0jbh6yhvssnbn5thsgz`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias_menu`
--

CREATE TABLE `categorias_menu` (
  `id` int NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `descripcion` text
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Volcado de datos para la tabla `categorias_menu`
--

INSERT INTO `categorias_menu` (`id`, `nombre`, `descripcion`) VALUES
(1, 'Entradas', 'Aperitivos y entradas para comenzar tu experiencia culinaria'),
(2, 'Platos Fuertes', 'Platos principales con los sabores tradicionales de la casa'),
(3, 'Postres', 'Deliciosos postres para finalizar tu comida'),
(4, 'Bebidas', 'Refrescos, jugos y bebidas especiales');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalles_pedido`
--

CREATE TABLE `detalles_pedido` (
  `id` int NOT NULL,
  `pedido_id` int NOT NULL,
  `menu_id` int NOT NULL,
  `cantidad` int NOT NULL,
  `precio_unitario` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Volcado de datos para la tabla `detalles_pedido`
--

INSERT INTO `detalles_pedido` (`id`, `pedido_id`, `menu_id`, `cantidad`, `precio_unitario`) VALUES
(1, 1, 1, 1, 12.50),
(2, 1, 8, 2, 4.00),
(3, 1, 6, 1, 7.00),
(4, 2, 3, 1, 18.00),
(5, 2, 7, 1, 5.50),
(6, 2, 9, 1, 6.00),
(7, 2, 2, 1, 6.00),
(8, 3, 4, 1, 16.50),
(9, 3, 8, 2, 4.00),
(10, 4, 5, 1, 15.00),
(11, 4, 6, 1, 7.00),
(12, 4, 10, 2, 2.50),
(13, 5, 1, 2, 12.50),
(14, 5, 2, 1, 6.00),
(15, 5, 9, 2, 6.00),
(16, 5, 7, 1, 5.50);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `facturas`
--

CREATE TABLE `facturas` (
  `id` int NOT NULL,
  `pedido_id` int NOT NULL,
  `numero_factura` varchar(20) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL,
  `impuestos` decimal(10,2) NOT NULL,
  `total` decimal(10,2) NOT NULL,
  `fecha_emision` datetime DEFAULT CURRENT_TIMESTAMP,
  `metodo_pago` enum('efectivo','tarjeta','paypal','deuna') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `menus`
--

CREATE TABLE `menus` (
  `id` int NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text,
  `precio` decimal(10,2) NOT NULL,
  `imagen_url` varchar(255) DEFAULT NULL,
  `categoria_id` int DEFAULT NULL,
  `disponible` tinyint(1) DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Volcado de datos para la tabla `menus`
--

INSERT INTO `menus` (`id`, `nombre`, `descripcion`, `precio`, `imagen_url`, `categoria_id`, `disponible`) VALUES
(1, 'Ceviche de Camarón', 'Fresco ceviche de camarón con limón, cebolla y cilantro acompañado de patacones', 12.50, '/images/ceviche-camaron.jpg', 1, 1),
(2, 'Empanadas de Viento', 'Crujientes empanadas rellenas de queso, acompañadas con ají', 6.00, '/images/empanadas-viento.jpg', 1, 1),
(3, 'Seco de Chivo', 'Tradicional seco de chivo slow-cooked con cerveza y especias, servido con arroz y maduro', 18.00, '/images/seco-chivo.jpg', 2, 1),
(4, 'Encocado de Pescado', 'Pescado fresco cocinado en leche de coco con ají y comino, acompañado de arroz y patacones', 16.50, '/images/encocado-pescado.jpg', 2, 1),
(5, 'Bistec a la Parrilla', 'Jugoso bistec a la parrilla con chimichurri, papas fritas y ensalada', 15.00, '/images/bistec-parrilla.jpg', 2, 1),
(6, 'Tres Leches', 'Delicioso pastel tres leches con crema y frutos rojos', 7.00, '/images/tres-leches.jpg', 3, 1),
(7, 'Helado de Maracuyá', 'Helado artesanal de maracuyá con salsa de fruta passion', 5.50, '/images/helado-maracuya.jpg', 3, 1),
(8, 'Jugo de Naranjilla', 'Refrescante jugo natural de naranjilla', 4.00, '/images/jugo-naranjilla.jpg', 4, 1),
(9, 'Cerveza Artesanal', 'Cerveza artesanal de la casa, lager refrescante', 6.00, '/images/cerveza-artesanal.jpg', 4, 1),
(10, 'Agua Mineral', 'Agua mineral sin gas 500ml', 2.50, '/images/agua-mineral.jpg', 4, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `mesas`
--

CREATE TABLE `mesas` (
  `id` int NOT NULL,
  `numero` int NOT NULL,
  `capacidad` int NOT NULL,
  `disponible` tinyint(1) DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Volcado de datos para la tabla `mesas`
--

INSERT INTO `mesas` (`id`, `numero`, `capacidad`, `disponible`) VALUES
(1, 1, 4, 1),
(2, 2, 4, 1),
(3, 3, 6, 1),
(4, 4, 2, 1),
(5, 5, 8, 1),
(6, 6, 4, 1),
(7, 7, 4, 1),
(8, 8, 6, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidos`
--

CREATE TABLE `pedidos` (
  `id` int NOT NULL,
  `usuario_id` int NOT NULL,
  `reserva_id` int DEFAULT NULL,
  `total` decimal(10,2) NOT NULL,
  `estado` enum('pendiente','en_proceso','completado','cancelado') DEFAULT 'pendiente',
  `fecha_pedido` datetime DEFAULT CURRENT_TIMESTAMP,
  `promocion_id` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Volcado de datos para la tabla `pedidos`
--

INSERT INTO `pedidos` (`id`, `usuario_id`, `reserva_id`, `total`, `estado`, `fecha_pedido`, `promocion_id`) VALUES
(1, 2, NULL, 24.50, 'completado', '2024-06-15 12:30:00', NULL),
(2, 3, NULL, 34.00, 'completado', '2024-06-15 13:15:00', NULL),
(3, 5, NULL, 18.50, 'en_proceso', '2024-06-15 14:00:00', NULL),
(4, 7, NULL, 29.00, 'pendiente', '2024-06-15 14:45:00', NULL),
(5, 9, NULL, 41.50, 'completado', '2024-06-15 15:30:00', NULL);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `promociones`
--

CREATE TABLE `promociones` (
  `id` int NOT NULL,
  `titulo` varchar(100) NOT NULL,
  `descripcion` text,
  `descuento` decimal(5,2) NOT NULL,
  `fecha_inicio` date NOT NULL,
  `fecha_fin` date NOT NULL,
  `activa` tinyint(1) DEFAULT '1'
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `puntos`
--

CREATE TABLE `puntos` (
  `id` int NOT NULL,
  `usuario_id` int NOT NULL,
  `pedido_id` int NOT NULL,
  `puntos_ganados` int NOT NULL,
  `puntos_usados` int DEFAULT '0',
  `fecha` datetime DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Volcado de datos para la tabla `puntos`
--

INSERT INTO `puntos` (`id`, `usuario_id`, `pedido_id`, `puntos_ganados`, `puntos_usados`, `fecha`) VALUES
(1, 2, 1, 4, 0, '2025-11-11 17:51:26'),
(2, 3, 2, 6, 0, '2025-11-11 17:51:26'),
(3, 9, 5, 8, 0, '2025-11-11 17:51:26');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `puntos_canje`
--

CREATE TABLE `puntos_canje` (
  `id` int NOT NULL,
  `usuario_id` int NOT NULL,
  `pedido_id` int NOT NULL,
  `puntos_canjeados` int NOT NULL,
  `descuento_aplicado` decimal(10,2) NOT NULL,
  `fecha_canje` datetime DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `reservas`
--

CREATE TABLE `reservas` (
  `id` int NOT NULL,
  `usuario_id` int NOT NULL,
  `mesa_id` int NOT NULL,
  `fecha_reserva` datetime NOT NULL,
  `num_personas` int NOT NULL,
  `estado` enum('pendiente','confirmada','cancelada') DEFAULT 'pendiente',
  `notas` text
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `contraseña` varchar(255) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `preferencias` text,
  `rol` enum('cliente','empleado','admin') DEFAULT 'cliente',
  `fecha_creacion` datetime DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `email`, `contraseña`, `telefono`, `preferencias`, `rol`, `fecha_creacion`) VALUES
(1, 'Administrador', 'admin@lacandela.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '0991234567', NULL, 'admin', '2025-11-11 17:51:26'),
(2, 'María González', 'maria.gonzalez@email.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '0987654321', 'Sin mariscos, prefiere carnes rojas', 'cliente', '2025-11-11 17:51:26'),
(3, 'Carlos Rodríguez', 'carlos.rodriguez@email.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '0971234567', 'Vegetariano, sin gluten', 'cliente', '2025-11-11 17:51:26'),
(4, 'Ana Martínez', 'ana.martinez@email.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '0998887777', 'Alergia a maní, prefiere pescado', 'cliente', '2025-11-11 17:51:26'),
(5, 'Luis Torres', 'luis.torres@email.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '0965554444', 'Sin restricciones, ama los postres', 'cliente', '2025-11-11 17:51:26'),
(6, 'Elena Vargas', 'elena.vargas@email.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '0951112222', 'Intolerante a lactosa, sin lácteos', 'cliente', '2025-11-11 17:51:26'),
(7, 'Pedro Castillo', 'pedro.castillo@email.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '0943334444', 'Prefiere platos picantes', 'cliente', '2025-11-11 17:51:26'),
(8, 'Sofía Herrera', 'sofia.herrera@email.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '0936667777', 'Vegana, solo productos vegetales', 'cliente', '2025-11-11 17:51:26'),
(9, 'Javier Méndez', 'javier.mendez@email.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '0929990000', 'Sin restricciones', 'cliente', '2025-11-11 17:51:26'),
(10, 'Isabel Díaz', 'isabel.diaz@email.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '0912223333', 'Alergia a mariscos, prefiere pollo', 'cliente', '2025-11-11 17:51:26'),
(11, 'Roberto Silva', 'roberto.silva@email.com', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '0904445555', 'Diabético, sin azúcar', 'cliente', '2025-11-11 17:51:26'),
(12, 'Gabriela', 'gaby48@outlook.com', '$2b$10$RahaxBhVq.GjaxYy2UnpD.OcyjD0TQ5xbFR3aNV9XPK.jZGqe9i/e', '123456789', NULL, 'cliente', '2025-11-14 14:07:36');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias_menu`
--
ALTER TABLE `categorias_menu`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `detalles_pedido`
--
ALTER TABLE `detalles_pedido`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pedido_id` (`pedido_id`),
  ADD KEY `menu_id` (`menu_id`);

--
-- Indices de la tabla `facturas`
--
ALTER TABLE `facturas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `numero_factura` (`numero_factura`),
  ADD KEY `pedido_id` (`pedido_id`);

--
-- Indices de la tabla `menus`
--
ALTER TABLE `menus`
  ADD PRIMARY KEY (`id`),
  ADD KEY `categoria_id` (`categoria_id`);

--
-- Indices de la tabla `mesas`
--
ALTER TABLE `mesas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `numero` (`numero`);

--
-- Indices de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`),
  ADD KEY `reserva_id` (`reserva_id`),
  ADD KEY `promocion_id` (`promocion_id`);

--
-- Indices de la tabla `promociones`
--
ALTER TABLE `promociones`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `puntos`
--
ALTER TABLE `puntos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`),
  ADD KEY `pedido_id` (`pedido_id`);

--
-- Indices de la tabla `puntos_canje`
--
ALTER TABLE `puntos_canje`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`),
  ADD KEY `pedido_id` (`pedido_id`);

--
-- Indices de la tabla `reservas`
--
ALTER TABLE `reservas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`),
  ADD KEY `mesa_id` (`mesa_id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categorias_menu`
--
ALTER TABLE `categorias_menu`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `detalles_pedido`
--
ALTER TABLE `detalles_pedido`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT de la tabla `facturas`
--
ALTER TABLE `facturas`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `menus`
--
ALTER TABLE `menus`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `mesas`
--
ALTER TABLE `mesas`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `promociones`
--
ALTER TABLE `promociones`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `puntos`
--
ALTER TABLE `puntos`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `puntos_canje`
--
ALTER TABLE `puntos_canje`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `reservas`
--
ALTER TABLE `reservas`
  MODIFY `id` int NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `detalles_pedido`
--
ALTER TABLE `detalles_pedido`
  ADD CONSTRAINT `detalles_pedido_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`),
  ADD CONSTRAINT `detalles_pedido_ibfk_2` FOREIGN KEY (`menu_id`) REFERENCES `menus` (`id`);

--
-- Filtros para la tabla `facturas`
--
ALTER TABLE `facturas`
  ADD CONSTRAINT `facturas_ibfk_1` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`);

--
-- Filtros para la tabla `menus`
--
ALTER TABLE `menus`
  ADD CONSTRAINT `menus_ibfk_1` FOREIGN KEY (`categoria_id`) REFERENCES `categorias_menu` (`id`);

--
-- Filtros para la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD CONSTRAINT `pedidos_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`),
  ADD CONSTRAINT `pedidos_ibfk_2` FOREIGN KEY (`reserva_id`) REFERENCES `reservas` (`id`),
  ADD CONSTRAINT `pedidos_ibfk_3` FOREIGN KEY (`promocion_id`) REFERENCES `promociones` (`id`);

--
-- Filtros para la tabla `puntos`
--
ALTER TABLE `puntos`
  ADD CONSTRAINT `puntos_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`),
  ADD CONSTRAINT `puntos_ibfk_2` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`);

--
-- Filtros para la tabla `puntos_canje`
--
ALTER TABLE `puntos_canje`
  ADD CONSTRAINT `puntos_canje_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`),
  ADD CONSTRAINT `puntos_canje_ibfk_2` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`);

--
-- Filtros para la tabla `reservas`
--
ALTER TABLE `reservas`
  ADD CONSTRAINT `reservas_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`),
  ADD CONSTRAINT `reservas_ibfk_2` FOREIGN KEY (`mesa_id`) REFERENCES `mesas` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
