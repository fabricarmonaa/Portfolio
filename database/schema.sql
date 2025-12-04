CREATE DATABASE IF NOT EXISTS portfolio_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE portfolio_db;

CREATE TABLE IF NOT EXISTS skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type ENUM('tech','soft') NOT NULL,
  level VARCHAR(50) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  short_description TEXT NOT NULL,
  long_description TEXT NOT NULL,
  tech_stack VARCHAR(255) NOT NULL,
  github_url VARCHAR(255) DEFAULT NULL,
  demo_url VARCHAR(255) DEFAULT NULL,
  featured TINYINT(1) NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO skills (name, type, level) VALUES
('JavaScript', 'tech', 'Avanzado'),
('Node.js', 'tech', 'Avanzado'),
('React', 'tech', 'Avanzado'),
('MySQL', 'tech', 'Intermedio'),
('TailwindCSS', 'tech', 'Intermedio'),
('Testing con Node', 'tech', 'Intermedio'),
('Comunicación', 'soft', 'Fuerte'),
('Trabajo en equipo', 'soft', 'Fuerte'),
('Resolución de problemas', 'soft', 'Intermedio')
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO projects (title, slug, short_description, long_description, tech_stack, github_url, demo_url, featured)
VALUES
('Control de pipeline comercial', 'pipeline-comercial', 'Panel para marketing y ventas con alertas en tiempo real.', 'Módulos de leads, actividades y performance con arquitectura CQRS en Node nativo, React con Vite y MySQL optimizado. Incluye segmentación, filtros por funnel y reportería exportable.', 'Node.js, Vite, React, MySQL, Tailwind', 'https://github.com/fabriciocarmona/pipeline-comercial', 'https://demo.fabriciocarmona.com/pipeline', 1),
('Landing de servicios IT', 'landing-servicios-it', 'Landing page optimizada para captar leads.', 'Sección de valor, paquetes de servicios, testimonios y formulario conectado a la API de contacto. Performance AA en Lighthouse y copy orientado a negocio.', 'React, TailwindCSS, Node.js', 'https://github.com/fabriciocarmona/landing-it', 'https://demo.fabriciocarmona.com/landing', 1),
('Automatización de reportes operativos', 'automatizacion-reportes', 'CLI para consolidar métricas y generar reportes.', 'Script Node que consume APIs internas y externas, normaliza datos y genera reportes programados con logs y validaciones de seguridad.', 'Node.js, MySQL', 'https://github.com/fabriciocarmona/automatizacion-reportes', 'https://demo.fabriciocarmona.com/reportes', 0)
ON DUPLICATE KEY UPDATE title = VALUES(title);
