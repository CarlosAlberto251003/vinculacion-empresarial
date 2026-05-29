CREATE DATABASE IF NOT EXISTS Gestion;
USE Gestion;


CREATE TABLE Area (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) UNIQUE NOT NULL,
    activo BOOLEAN DEFAULT TRUE
);

CREATE TABLE TipoEspacio (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    categoriaEvaluacion ENUM('SALONES', 'SANITARIOS', 'AREAS_COMUNES') NOT NULL,
    activo BOOLEAN DEFAULT TRUE
);

CREATE TABLE Grupo (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    activo BOOLEAN DEFAULT TRUE
);

CREATE TABLE VerificationToken (
    identifier VARCHAR(191) NOT NULL,
    token VARCHAR(191) UNIQUE NOT NULL,
    expires DATETIME(3) NOT NULL,
    UNIQUE KEY (identifier, token)
);


CREATE TABLE User (
    id VARCHAR(191) PRIMARY KEY, 
    name VARCHAR(191) NULL,
    email VARCHAR(191) UNIQUE NOT NULL,
    emailVerified DATETIME(3) NULL,
    image VARCHAR(191) NULL,
    password VARCHAR(191) NULL,
    role ENUM('STAFF', 'ADMIN', 'TECNICO') DEFAULT 'STAFF',
    areaId INT NULL,
    createdAt DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
    updatedAt DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
    FOREIGN KEY (areaId) REFERENCES Area(id) ON DELETE SET NULL
);

CREATE TABLE Account (
    id VARCHAR(191) PRIMARY KEY,
    userId VARCHAR(191) NOT NULL,
    type VARCHAR(191) NOT NULL,
    provider VARCHAR(191) NOT NULL,
    providerAccountId VARCHAR(191) NOT NULL,
    refresh_token TEXT NULL,
    access_token TEXT NULL,
    expires_at INT NULL,
    token_type VARCHAR(191) NULL,
    scope VARCHAR(191) NULL,
    id_token TEXT NULL,
    session_state VARCHAR(191) NULL,
    UNIQUE KEY (provider, providerAccountId),
    FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE
);

CREATE TABLE Session (
    id VARCHAR(191) PRIMARY KEY,
    sessionToken VARCHAR(191) UNIQUE NOT NULL,
    userId VARCHAR(191) NOT NULL,
    expires DATETIME(3) NOT NULL,
    FOREIGN KEY (userId) REFERENCES User(id) ON DELETE CASCADE
);


CREATE TABLE Espacio (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL, -- Homologado (antes 'espacio')
    piso VARCHAR(50) NULL,
    activo BOOLEAN DEFAULT TRUE,
    grupoId INT NOT NULL,         -- Homologado (antes 'idGrupo')
    tipoEspacioId INT NOT NULL,   -- Homologado (antes 'idTipoEspacio')
    FOREIGN KEY (grupoId) REFERENCES Grupo(id),
    FOREIGN KEY (tipoEspacioId) REFERENCES TipoEspacio(id)
);

CREATE TABLE Personal (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    createdAt DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
    areaId INT NULL,
    rol ENUM('STAFF', 'ADMIN', 'TECNICO') NULL,
    FOREIGN KEY (areaId) REFERENCES Area(id) ON DELETE SET NULL
);

CREATE TABLE Reporte (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fechaCreacion DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
    fechaInspeccion DATETIME(3) NOT NULL,
    nombreSolicitante VARCHAR(50) NOT NULL,
    espacioId INT NOT NULL,       -- Homologado (antes 'idEspacio')
    descripcion VARCHAR(500) NULL,
    estado ENUM('PENDIENTE', 'EN_PROCESO', 'ATENDIDO') DEFAULT 'PENDIENTE',
    areaResponsableId INT NULL,   -- Normalizado (FK en lugar de VARCHAR)
    observaciones VARCHAR(500) NULL,
    fechaAtencion DATETIME(3) NULL,
    fechaResolucion DATETIME(3) NULL,
    evaluacion JSON NULL,
    isDraft BOOLEAN DEFAULT FALSE,
    creadoPorId VARCHAR(191) NULL,
    personalResponsableId INT NULL,
    
    FOREIGN KEY (espacioId) REFERENCES Espacio(id),
    FOREIGN KEY (areaResponsableId) REFERENCES Area(id) ON DELETE SET NULL,
    FOREIGN KEY (creadoPorId) REFERENCES User(id) ON DELETE SET NULL,
    FOREIGN KEY (personalResponsableId) REFERENCES Personal(id) ON DELETE SET NULL,
    
    INDEX idx_estado (estado),
    INDEX idx_fechaCreacion (fechaCreacion)
);



CREATE TABLE LogAccion (
    id INT AUTO_INCREMENT PRIMARY KEY,
    createdAt DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
    usuarioLogin VARCHAR(200) NOT NULL,
    usuarioReal VARCHAR(100) NULL,
    accion VARCHAR(200) NOT NULL,
    detalle VARCHAR(500) NULL,
    ip VARCHAR(45) NULL,
    dispositivo VARCHAR(200) NULL,
    areaId INT NULL,
    reporteId INT NULL,
    FOREIGN KEY (areaId) REFERENCES Area(id) ON DELETE SET NULL,
    FOREIGN KEY (reporteId) REFERENCES Reporte(id) ON DELETE SET NULL
);
