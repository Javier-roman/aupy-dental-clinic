-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Servidor: mysql
-- Tiempo de generación: 17-12-2025 a las 15:52:02
-- Versión del servidor: 8.0.44
-- Versión de PHP: 8.3.26

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `aupy`
--
CREATE DATABASE IF NOT EXISTS `aupy` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `aupy`;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `documentos`
--

CREATE TABLE `documentos` (
  `id_documento` int NOT NULL,
  `id_paciente` int NOT NULL,
  `nombre_archivo` varchar(255) NOT NULL,
  `ruta` varchar(255) NOT NULL,
  `tipo` varchar(100) DEFAULT NULL,
  `fecha_subida` datetime DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Volcado de datos para la tabla `documentos`
--

INSERT INTO `documentos` (`id_documento`, `id_paciente`, `nombre_archivo`, `ruta`, `tipo`, `fecha_subida`) VALUES
(2, 11, 'logo_escritorio.jpg', '1765293211931-logo_escritorio.jpg', 'image/jpeg', '2025-12-09 15:13:31'),
(3, 11, '375B1A1- DHCP.docx (1).pdf', '1765293575399-375B1A1- DHCP.docx (1).pdf', 'application/pdf', '2025-12-09 15:19:35');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `higienista`
--

CREATE TABLE `higienista` (
  `id_higienista` int NOT NULL,
  `nombre` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `apellido` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `telefono` varchar(20) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `email` varchar(100) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `higienista`
--

INSERT INTO `higienista` (`id_higienista`, `nombre`, `apellido`, `telefono`, `email`, `password`) VALUES
(17, 'aaaa', 'aaaa', '987654321', 'sss@ssaa.com', '$2b$10$P3iYs7.aIk0jtMjTEOLew.CwBShnDxw.OzTC74qfgIG5axeUKA6aO');

--
-- Disparadores `higienista`
--
DELIMITER $$
CREATE TRIGGER `after_insert_higienista` AFTER INSERT ON `higienista` FOR EACH ROW BEGIN
  INSERT INTO usuario (nombre, apellido, email, password, telefono, rol)
  VALUES (NEW.nombre, NEW.apellido, NEW.email, NEW.password, NEW.telefono, 'Higienista');
END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `paciente`
--

CREATE TABLE `paciente` (
  `id_paciente` int NOT NULL,
  `nombre` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `apellido` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `telefono` varchar(20) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `direccion` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `fecha_nacimiento` date DEFAULT NULL,
  `historial` text COLLATE utf8mb4_general_ci,
  `observaciones` longtext COLLATE utf8mb4_general_ci,
  `consentimientos` json DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `paciente`
--

INSERT INTO `paciente` (`id_paciente`, `nombre`, `apellido`, `email`, `password`, `telefono`, `direccion`, `fecha_nacimiento`, `historial`, `observaciones`, `consentimientos`) VALUES
(11, 'Lauritas', 'Martínez', 'laura.martinez@example.com', 'abc123', '612345678', 'Carrer Mallorca 120, Barcelona', '1990-04-09', 'Paciente sin antecedentes relevantes.\nRevisiones anuales.\nÚltima visita en buen estado general.', 'Muy colaboradora, buen seguimiento de pautas.', '[]'),
(12, 'Carlos', 'Gómez', 'carlos.gomez@example.com', 'abc123', '622345679', 'Carrer Balmes 50, Barcelona', '1985-07-23', 'Diabético tipo 2.\nControl de glucosa mensual.', 'Requiere recordatorios para revisiones.', '[\"Consentimiento general firmado el 2023-12-15\"]'),
(13, 'Marta', 'López', 'marta.lopez@example.com', 'abc123', '633456780', 'Carrer Pau Claris 200, Barcelona', '1992-02-18', 'Alergia a penicilina.\nSin otras patologías relevantes.', 'Sigue indicaciones sin problemas.', '[\"Consentimiento general firmado el 2024-02-05\"]'),
(14, 'Javisitas', 'Sánchez', 'javier.sanchez@example.com', 'abc123', '644567891', 'Carrer Diputació 75, Barcelona', '1988-11-26', 'Cirugía dental menor en 2022.\nBuena higiene bucal.', 'Participa activamente en tratamiento.', '1'),
(15, 'Ana', 'Fernández', 'ana.fernandez@example.com', 'abc123', '655678902', 'Carrer Aribau 120, Barcelona', '1995-06-10', 'Embarazo en 2023.\nSin otras enfermedades.', 'Muy puntual y colaboradora.', '[\"Consentimiento general firmado el 2024-03-01\"]'),
(16, 'Luis', 'Ramírez', 'luis.ramirez@example.com', 'abc123', '666789013', 'Carrer Gran Via 150, Barcelona', '1982-09-05', 'Hipertensión controlada.\nVisitas trimestrales.', 'Debe seguir dieta y medicación.', '[\"Consentimiento general firmado el 2024-01-25\"]'),
(17, 'Sofía', 'Torres', 'sofia.torres@example.com', 'abc123', '677890124', 'Carrer Sants 45, Barcelona', '1998-12-14', 'Sin antecedentes médicos.\nVisitas preventivas.', 'Participa activamente en controles.', '[\"Consentimiento general firmado el 2024-02-18\"]'),
(18, 'Pedro', 'Moreno', 'pedro.moreno@example.com', 'abc123', '688901235', 'Carrer Marina 30, Barcelona', '1987-03-22', 'Operación de muela del juicio en 2021.\nBuena recuperación.', 'Sigue recomendaciones al pie de la letra.', '[\"Consentimiento general firmado el 2023-10-12\"]'),
(19, 'Lucía', 'Vargas', 'lucia.vargas@example.com', 'abc123', '699012346', 'Carrer Roger de Llúria 90, Barcelona', '1991-08-09', 'Alergia al polen.\nSin problemas dentales.', 'Muy colaboradora y puntual.', '[\"Consentimiento general firmado el 2024-01-08\"]'),
(20, 'David', 'Ruiz', 'david.ruiz@example.com', 'abc123', '600123457', 'Carrer Casp 160, Barcelona', '1984-05-17', 'Revisión anual.\nSin enfermedades crónicas.', 'Cumple con todas las recomendaciones.', '[\"Consentimiento general firmado el 2024-02-22\"]');

--
-- Disparadores `paciente`
--
DELIMITER $$
CREATE TRIGGER `guardar_email_antiguo_BU` BEFORE UPDATE ON `paciente` FOR EACH ROW BEGIN
  
  IF OLD.email <> NEW.email THEN
    INSERT INTO email_historico (id_paciente, email)
    VALUES (OLD.id_paciente, OLD.email);
  END IF;
END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuario`
--

CREATE TABLE `usuario` (
  `id_usuario` int NOT NULL,
  `nombre` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `apellido` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `telefono` varchar(20) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `rol` enum('Administrador','Higienista') COLLATE utf8mb4_general_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuario`
--

INSERT INTO `usuario` (`id_usuario`, `nombre`, `apellido`, `email`, `password`, `telefono`, `rol`) VALUES
(1, 'Adri', 'Arqu Garcia', 'aarquegarcia@gmail.com', '$2b$10$mDO7qpaUl4nRaGrdCxX1FulCWdXPART6Dv4SsU.Jz4fSewn0kfIuG', '654611685', 'Higienista'),
(7, 'Admin', 'Administrador', 'aarqueg@gmail.com', '$2b$10$oB0IVyRAjnsX4clxlDwNK.EtcL0/o7Ihx2ojwH1MNwvKDFsnq04US', '654611696', 'Administrador'),
(8, 'Luis', 'Quesada', 'luisq@gmail.com', '$2b$10$TG8drCZB8YFbeORCsDC0YuUNekiLwR7.XFBh7hNpaWqkCKlt.pSka', '654611685', 'Higienista'),
(9, 'cliente', 'toothire', 'toothire.info@gmail.com', '$2b$10$t6GsBxqQkeXOB4OuaaV/QepWy452Os2dXsQ3CUxOJDDku2v0S3bf2', '+687765822', 'Higienista'),
(10, 'wqedwsasa', 'sdfsvscdae', 'adcvsasa@jsbc.esb', '$2b$10$7zWl7SDwOpZd775BBOlwRurvQ3cyA7SjLACYhKTluZd5tXDX52Z7y', '987654321', 'Higienista'),
(11, 'Luis', 'Quesada', 'luisquesada1408@gmail.com', '$2b$10$/LFNR4u4PsszvM3ZuWqrxeNhONWeHUQgpIu6GluML5WI.gaVQEDDe', '987654321', 'Higienista'),
(12, 'pepe', 'ladoa', 'aaa@aaaa.com', '$2b$10$d24UtjEA6MD1Sg6KM665HucnYmARUBOOhfFv.ghXuzvD2Z5Zkr6Pu', '987654321', 'Higienista'),
(13, 'aaaa', 'aaaa', 'sss@ssaa.com', '$2b$10$P3iYs7.aIk0jtMjTEOLew.CwBShnDxw.OzTC74qfgIG5axeUKA6aO', '987654321', 'Higienista');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `visita`
--

CREATE TABLE `visita` (
  `id_visita` int NOT NULL,
  `id_paciente` int NOT NULL,
  `id_higienista` int NOT NULL,
  `fecha_visita` datetime NOT NULL,
  `diagnostico_tratamiento` text COLLATE utf8mb4_general_ci,
  `box` tinyint UNSIGNED DEFAULT NULL,
  `estado` enum('Pendiente','En curso','Finalizada','Cancelada') COLLATE utf8mb4_general_ci DEFAULT 'Pendiente'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Disparadores `visita`
--
DELIMITER $$
CREATE TRIGGER `asignar_box_BI` BEFORE INSERT ON `visita` FOR EACH ROW BEGIN
  
  IF NEW.box IS NULL THEN
    
    IF NOT EXISTS (
      SELECT 1
      FROM visita
      WHERE id_higienista = NEW.id_higienista
        AND fecha_visita = NEW.fecha_visita
    ) THEN
      
      SET NEW.box = (
        SELECT MIN(b)
        FROM (SELECT 1 AS b UNION ALL SELECT 2 UNION ALL SELECT 3) AS boxes
        WHERE b NOT IN (
          SELECT box 
          FROM visita
          WHERE fecha_visita = NEW.fecha_visita
        )
      );
    ELSE
      
      SET NEW.box = NULL;
    END IF;
  END IF;
END
$$
DELIMITER ;
DELIMITER $$
CREATE TRIGGER `comprobar_higienista_BI` BEFORE INSERT ON `visita` FOR EACH ROW BEGIN
    IF EXISTS (
        SELECT 1
        FROM visita
        WHERE id_higienista = NEW.id_higienista
          AND fecha_visita = NEW.fecha_visita
    ) THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'El higienista ya tiene otra visita en esta fecha y hora';
    END IF;
END
$$
DELIMITER ;
DELIMITER $$
CREATE TRIGGER `guardar_cancelacion_AU` AFTER UPDATE ON `visita` FOR EACH ROW BEGIN
  IF NEW.estado = 'Cancelada' AND OLD.estado <> 'Cancelada' THEN
    INSERT INTO visitas_canceladas (
      id_visita, id_paciente, id_higienista,
      fecha_original, hora_original, motivo
    )
    VALUES (
      OLD.id_visita,
      OLD.id_paciente,
      OLD.id_higienista,
      DATE(OLD.fecha_visita),
      TIME(OLD.fecha_visita),
      'Cancelacin automtica por cambio de estado'
    );
  END IF;
END
$$
DELIMITER ;

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `documentos`
--
ALTER TABLE `documentos`
  ADD PRIMARY KEY (`id_documento`),
  ADD KEY `fk_paciente` (`id_paciente`);

--
-- Indices de la tabla `higienista`
--
ALTER TABLE `higienista`
  ADD PRIMARY KEY (`id_higienista`),
  ADD UNIQUE KEY `correo` (`email`);

--
-- Indices de la tabla `paciente`
--
ALTER TABLE `paciente`
  ADD PRIMARY KEY (`id_paciente`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indices de la tabla `usuario`
--
ALTER TABLE `usuario`
  ADD PRIMARY KEY (`id_usuario`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indices de la tabla `visita`
--
ALTER TABLE `visita`
  ADD PRIMARY KEY (`id_visita`),
  ADD KEY `id_paciente` (`id_paciente`),
  ADD KEY `id_higienista` (`id_higienista`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `documentos`
--
ALTER TABLE `documentos`
  MODIFY `id_documento` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `higienista`
--
ALTER TABLE `higienista`
  MODIFY `id_higienista` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT de la tabla `paciente`
--
ALTER TABLE `paciente`
  MODIFY `id_paciente` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT de la tabla `usuario`
--
ALTER TABLE `usuario`
  MODIFY `id_usuario` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT de la tabla `visita`
--
ALTER TABLE `visita`
  MODIFY `id_visita` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `documentos`
--
ALTER TABLE `documentos`
  ADD CONSTRAINT `fk_paciente` FOREIGN KEY (`id_paciente`) REFERENCES `paciente` (`id_paciente`) ON DELETE CASCADE;

--
-- Filtros para la tabla `visita`
--
ALTER TABLE `visita`
  ADD CONSTRAINT `visita_ibfk_1` FOREIGN KEY (`id_paciente`) REFERENCES `paciente` (`id_paciente`),
  ADD CONSTRAINT `visita_ibfk_2` FOREIGN KEY (`id_higienista`) REFERENCES `higienista` (`id_higienista`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
