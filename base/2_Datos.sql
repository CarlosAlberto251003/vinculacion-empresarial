USE Gestion;

SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE Reporte;
TRUNCATE TABLE Personal;
TRUNCATE TABLE Account;
TRUNCATE TABLE Session;
TRUNCATE TABLE User;
TRUNCATE TABLE Espacio;
TRUNCATE TABLE Grupo;
TRUNCATE TABLE TipoEspacio;
TRUNCATE TABLE Area;
SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO Area (id, nombre, activo) VALUES
(1, 'General', 1),
(2, 'Mantenimiento General', 1),
(3, 'Electricidad', 1),
(4, 'Plomería', 1),
(5, 'Limpieza', 1),
(6, 'Infraestructura', 1),
(7, 'Tecnología', 1);

INSERT INTO TipoEspacio (id, nombre, categoriaEvaluacion) VALUES
(1, 'Aula', 'SALONES'),
(2, 'Laboratorio', 'SALONES'),
(3, 'Taller', 'SALONES'),
(4, 'Servicio Sanitario', 'SANITARIOS'),
(5, 'Área Administrativa', 'SALONES'),
(6, 'Área Común', 'AREAS_COMUNES');

INSERT INTO Grupo (id, nombre) VALUES
(1, 'Bloque J'), (2, 'Bloque A1'), (3, 'Bloque A2'), (4, 'Bloque A3'),
(5, 'Bloque A4'), (6, 'Bloque A5'), (7, 'Bloque A6'), (8, 'Bloque A7'),
(9, 'Bloque A8'), (10, 'Bloque A9'), (11, 'Bloque A10'), (12, 'Bloque A11'),
(13, 'Bloque PG'), (14, 'Centro Tecnológico'), (15, 'Laboratorios Generales'),
(16, 'Laboratorio 1'), (17, 'Laboratorio 2'), (18, 'Laboratorio 3'),
(19, 'Laboratorio 4'), (20, 'Área de Medios'), (21, 'Servicios Sanitarios'),
(22, 'Edificio Administrativo'), (23, 'Centro Documental'), (24, 'Edificio Académico'),
(25, 'Edificio Formación'), (26, 'Centro Integral'), (27, 'Zonas Comunes');

DELIMITER $$

CREATE PROCEDURE InsertRooms(IN p_prefix VARCHAR(10), IN p_count INT, IN p_grupoId INT, IN p_tipoEspacioId INT)
BEGIN
    DECLARE i INT DEFAULT 1;
    WHILE i <= p_count DO
        INSERT INTO Espacio (nombre, grupoId, tipoEspacioId)
        VALUES (CONCAT(p_prefix, LPAD(i, 3, '0')), p_grupoId, p_tipoEspacioId);
        SET i = i + 1;
    END WHILE;
END$$

CREATE PROCEDURE InsertLabAreas(IN p_start INT, IN p_end INT, IN p_piso VARCHAR(50), IN p_grupoId INT, IN p_tipoEspacioId INT)
BEGIN
    DECLARE i INT;
    SET i = p_start;
    WHILE i <= p_end DO
        INSERT INTO Espacio (nombre, piso, grupoId, tipoEspacioId)
        VALUES (CONCAT('Área técnica ', LPAD(i, 2, '0')), p_piso, p_grupoId, p_tipoEspacioId);
        SET i = i + 1;
    END WHILE;
END$$

DELIMITER ;

CALL InsertRooms('J-', 7, 1, 1);
CALL InsertRooms('B1-', 15, 2, 1);
CALL InsertRooms('B2-', 15, 3, 1);
CALL InsertRooms('B3-', 19, 4, 1);
CALL InsertRooms('B4-', 12, 5, 1);
CALL InsertRooms('B5-', 19, 6, 1);
CALL InsertRooms('B6-', 21, 7, 1);
CALL InsertRooms('B7-', 18, 8, 1);
CALL InsertRooms('B8-', 27, 9, 1);
CALL InsertRooms('B9-', 16, 10, 1);
CALL InsertRooms('B10-', 23, 11, 1);
CALL InsertRooms('B11-', 34, 12, 1);
CALL InsertRooms('PG-', 25, 13, 1);

INSERT INTO Espacio (nombre, grupoId, tipoEspacioId) VALUES
('Aula 1', 14, 1), ('Aula 2', 14, 1), ('Aula 3', 14, 1),
('Aula 4', 14, 1), ('Aula 5', 14, 1), ('Aula 6', 14, 1),
('Aula 7', 14, 1), ('Aula 8', 14, 1), ('Aula 9', 14, 1);

INSERT INTO Espacio (nombre, grupoId, tipoEspacioId) VALUES
('Lab. Experimental 1', 15, 2), ('Lab. Experimental 2', 15, 2),
('Lab. Experimental 3', 15, 2), ('Lab. Experimental 4', 15, 2);

CALL InsertLabAreas(1, 10, 'Planta Baja', 16, 2);
CALL InsertLabAreas(11, 12, '1er Piso', 16, 2);
CALL InsertLabAreas(1, 8, 'Planta Baja', 17, 2);
CALL InsertLabAreas(1, 10, 'Planta Baja', 18, 2);
CALL InsertLabAreas(11, 20, '1er Piso', 18, 2);
CALL InsertLabAreas(21, 33, '2do Piso', 18, 2);
CALL InsertLabAreas(1, 10, 'Planta Baja', 19, 2);
CALL InsertLabAreas(11, 14, '1er Piso', 19, 2);

INSERT INTO Espacio (nombre, grupoId, tipoEspacioId) VALUES
('Taller Audiovisual', 20, 3), ('Taller Editorial', 20, 3), ('Taller Multimedia', 20, 3);

INSERT INTO Espacio (nombre, piso, grupoId, tipoEspacioId) VALUES
('Bloque Norte planta baja', 'Planta Baja', 21, 4), ('Bloque Norte 1er piso', '1er Piso', 21, 4),
('Bloque Norte 2do piso', '2do Piso', 21, 4), ('Bloque Sur planta baja', 'Planta Baja', 21, 4),
('Bloque Sur 1er piso', '1er Piso', 21, 4), ('Bloque Sur 2do piso', '2do Piso', 21, 4),
('Bloque Este planta baja', 'Planta Baja', 21, 4), ('Bloque Este 1er piso', '1er Piso', 21, 4),
('Bloque Este 2do piso', '2do Piso', 21, 4), ('Bloque Oeste planta baja', 'Planta Baja', 21, 4),
('Bloque Oeste 1er piso', '1er Piso', 21, 4), ('Bloque Oeste 2do piso', '2do Piso', 21, 4),
('Centro Documental', NULL, 21, 4), ('Mixto', NULL, 21, 4), ('Multigénero', NULL, 21, 4);

INSERT INTO Espacio (nombre, piso, grupoId, tipoEspacioId) VALUES
('Planta Baja', 'Planta Baja', 22, 5), ('Primer Piso', '1er Piso', 22, 5), ('Segundo Piso', '2do Piso', 22, 5),
('Planta Baja', 'Planta Baja', 23, 5), ('Primer Piso', '1er Piso', 23, 5);


DROP PROCEDURE IF EXISTS InsertRooms;
DROP PROCEDURE IF EXISTS InsertLabAreas;


INSERT INTO User (id, name, email, password, role, areaId) VALUES
('usr_admin', 'Administrador', 'admin@faciltrack.local', '$2b$12$JNDUWhdCd5kK5tXwYlPLSe5XYtEr7ChvODeT72qKY3apIjsSMxXGW', 'ADMIN', 1);




INSERT INTO Espacio (nombre, piso, grupoId, tipoEspacioId) VALUES
('Zona Académica planta baja', 'Planta Baja', 21, 4),
('Zona Académica 1er piso', '1er Piso', 21, 4),
('Zona Académica 2do piso', '2do Piso', 21, 4),
('Zona Administrativa planta baja', 'Planta Baja', 21, 4),
('Zona Administrativa 1er piso', '1er Piso', 21, 4),
('Zona Administrativa 2do piso', '2do Piso', 21, 4),
('Centro Tecnológico 1er piso', '1er Piso', 21, 4),
('Centro Tecnológico 2do piso', '2do Piso', 21, 4),
('Centro de Idiomas 2do piso', '2do Piso', 21, 4),
('Edificio Multiusos planta baja', 'Planta Baja', 21, 4),
('Edificio Multiusos 1er piso', '1er Piso', 21, 4),
('Edificio Multiusos 2do piso', '2do Piso', 21, 4),
('Centro de Atención planta baja', 'Planta Baja', 21, 4),
('Centro de Atención 1er piso', '1er Piso', 21, 4),
('Centro de Atención 2do piso', '2do Piso', 21, 4),
('Anexo Norte', NULL, 21, 4),
('Edificio de Servicios planta baja', 'Planta Baja', 21, 4),
('Edificio de Servicios 1er piso', '1er Piso', 21, 4),
('Edificio de Servicios 2do piso', '2do Piso', 21, 4),
('Área de Extensión', NULL, 21, 4),
('Torre Administrativa planta baja', 'Planta Baja', 21, 4),
('Torre Administrativa 1er piso', '1er Piso', 21, 4),
('Torre Administrativa 2do piso', '2do Piso', 21, 4),
('Kiosco Norte', NULL, 21, 4),
('Kiosco Oriente', NULL, 21, 4),
('Laboratorio 1', NULL, 21, 4),
('Laboratorio 2', NULL, 21, 4),
('Laboratorio 3 planta baja', 'Planta Baja', 21, 4),
('Laboratorio 3 1er piso', '1er Piso', 21, 4),
('Laboratorio 3 2do piso', '2do Piso', 21, 4),
('Laboratorio 4', NULL, 21, 4),
('Sala de personal', NULL, 21, 4),
('Auditorio principal', NULL, 21, 4);

INSERT INTO Espacio (nombre, piso, grupoId, tipoEspacioId) VALUES
('PB - Atención institucional', 'Planta Baja', 24, 5),
('PB - Tutorías', 'Planta Baja', 24, 5),
('PB - Sala principal', 'Planta Baja', 24, 5),
('PB - Soporte técnico', 'Planta Baja', 24, 5),
('1er Piso - División académica', '1er Piso', 24, 5),
('2do Piso - Apoyo académico', '2do Piso', 24, 5),
('2do Piso - Laboratorio de idiomas', '2do Piso', 24, 5),
('2do Piso - Plataforma educativa', '2do Piso', 24, 5),
('2do Piso - Sala asesoría 1', '2do Piso', 24, 5),
('2do Piso - Sala asesoría 2', '2do Piso', 24, 5),
('2do Piso - Sala asesoría 3', '2do Piso', 24, 5),
('2do Piso - Sala asesoría 4', '2do Piso', 24, 5),
('2do Piso - Sala asesoría 5', '2do Piso', 24, 5),
('2do Piso - Sala asesoría 6', '2do Piso', 24, 5),
('2do Piso - Sala asesoría 7', '2do Piso', 24, 5),
('2do Piso - Sala asesoría 8', '2do Piso', 24, 5),
('2do Piso - Sala asesoría 9', '2do Piso', 24, 5),
('2do Piso - Sala asesoría 10', '2do Piso', 24, 5),
('2do Piso - Sala asesoría 11', '2do Piso', 24, 5),
('2do Piso - Sala asesoría 12', '2do Piso', 24, 5),
('2do Piso - Sala asesoría 13', '2do Piso', 24, 5),
('2do Piso - Sala de juntas', '2do Piso', 24, 5),
('2do Piso - Sala de profesores', '2do Piso', 24, 5),
('2do Piso - Sistemas', '2do Piso', 24, 5);

INSERT INTO Espacio (nombre, piso, grupoId, tipoEspacioId) VALUES
('PB - Educación continua', 'Planta Baja', 25, 5),
('PB - Sala A', 'Planta Baja', 25, 5),
('PB - Sala B', 'Planta Baja', 25, 5),
('PB - Sala C', 'Planta Baja', 25, 5),
('PB - Sala D', 'Planta Baja', 25, 5),
('PB - Sala E', 'Planta Baja', 25, 5),
('1er Piso - Sala F', '1er Piso', 25, 5),
('1er Piso - Sala G', '1er Piso', 25, 5),
('1er Piso - Modalidad abierta', '1er Piso', 25, 5),
('2do Piso - Centro de idiomas', '2do Piso', 25, 5),
('2do Piso - Sala H', '2do Piso', 25, 5),
('2do Piso - Sala I', '2do Piso', 25, 5);

INSERT INTO Espacio (nombre, piso, grupoId, tipoEspacioId) VALUES
('Planta Baja', 'Planta Baja', 26, 6),
('Primer Piso', '1er Piso', 26, 6),
('Segundo Piso', '2do Piso', 26, 6),
('Área deportiva administrativa', NULL, 26, 6),
('Gimnasio cubierto', NULL, 26, 6),
('Canchas exteriores', NULL, 26, 6),
('Sala cultural', NULL, 26, 6);

INSERT INTO Espacio (nombre, piso, grupoId, tipoEspacioId) VALUES
('Zona deportiva', NULL, 27, 6),
('Plaza Norte', NULL, 27, 6),
('Plaza Sur', NULL, 27, 6),
('Explanada central', NULL, 27, 6),
('Jardín académico', NULL, 27, 6),
('Punto de apoyo estudiantil', NULL, 27, 6);