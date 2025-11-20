import db from '../db.js';

// Subir imagen y actualizar perfil de usuario
const uploadProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No se proporcionó ninguna imagen'
      });
    }

    const userId = req.user.userId;
    const imageUrl = `/uploads/${req.file.filename}`;

    // Actualizar la URL de la imagen en la base de datos
    // Primero necesitarías agregar una columna 'imagen_url' a tu tabla usuarios
    const [result] = await db.execute(
      'UPDATE usuarios SET imagen_url = ? WHERE id = ?',
      [imageUrl, userId]
    );

    res.json({
      success: true,
      message: 'Imagen de perfil actualizada exitosamente',
      imageUrl: imageUrl
    });

  } catch (error) {
    console.error('Error subiendo imagen:', error);
    res.status(500).json({
      success: false,
      message: 'Error al subir imagen',
      error: error.message
    });
  }
};

// Subir imagen para menús (para administradores)
const uploadMenuImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No se proporcionó ninguna imagen'
      });
    }

    const { menuId } = req.params;
    const imageUrl = `/uploads/${req.file.filename}`;

    // Actualizar la imagen del menú en la base de datos
    const [result] = await db.execute(
      'UPDATE menus SET imagen_url = ? WHERE id = ?',
      [imageUrl, menuId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Menú no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Imagen del menú actualizada exitosamente',
      imageUrl: imageUrl
    });

  } catch (error) {
    console.error('Error subiendo imagen de menú:', error);
    res.status(500).json({
      success: false,
      message: 'Error al subir imagen del menú',
      error: error.message
    });
  }
};

export { uploadProfileImage, uploadMenuImage };