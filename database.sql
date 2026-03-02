-- =============================================
-- TIENDA DE CAFÉ - Base de datos
-- Importar este archivo en phpMyAdmin
-- =============================================

CREATE DATABASE IF NOT EXISTS tienda_cafe;
USE tienda_cafe;

-- Tabla de suscriptores
CREATE TABLE IF NOT EXISTS contactos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  fecha_registro DATETIME DEFAULT NOW()
);

-- Tabla de usuarios con roles
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL,
  rol ENUM('administrador', 'usuario') NOT NULL,
  fecha_creacion DATETIME DEFAULT NOW()
);

-- Usuarios de prueba
INSERT INTO usuarios (usuario, password, rol) VALUES
('admin', 'admin123', 'administrador'),
('nahuel', 'nahuel234', 'usuario');
