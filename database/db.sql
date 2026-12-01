-- drop database SOLPERU;
create database SOLPERU;
use SOLPERU;

create table candidatos (
	IdCandidato int auto_increment primary key not null,
    Nombre varchar(100) not null,
    Apellido varchar(100) not null,
    Eslogan VARCHAR(200) not null
);
INSERT INTO candidatos
(IdCandidato, Nombre, Apellido, Eslogan)
VALUES

-- DEPORTES
(1, 'Carlos', 'Ramirez', 'Unidos por el deporte, fortalecemos nuestro equipo.'),
(2, 'Andrea', 'Fernandez', 'Mas actividad fisica, mas salud y bienestar.'),
(3, 'Miguel', 'Torres', 'El deporte nos une y nos hace mejores.'),

-- SEGURIDAD
(4, 'Lucia', 'Castillo', 'La seguridad de todos es nuestra prioridad.'),
(5, 'Jorge', 'Mendoza', 'Un entorno seguro comienza con buenas decisiones.'),
(6, 'Patricia', 'Vargas', 'Prevenir riesgos es proteger nuestro futuro.'),

-- PRIMEROS AUXILIOS
(7, 'Daniel', 'Herrera', 'Estar preparados puede salvar una vida.'),
(8, 'Valeria', 'Rojas', 'Capacitacion y prevencion ante cualquier emergencia.'),
(9, 'Fernando', 'Salazar', 'Una respuesta rapida puede marcar la diferencia.');


create table personales (
	IdPersonal int auto_increment primary key not null,
     DNI CHAR(8) not NULL UNIQUE,
    Nombre varchar(100) not null,
    Apellido varchar(100) not null,
    Genero char(1) not null check(genero in ('F', 'M')),
    FechaNacimiento date not null,
    TipoContrato VARCHAR(100) not null,
    Direccion varchar(100)
    
);
INSERT INTO personales
(IdPersonal, DNI, Nombre, Apellido, Genero, FechaNacimiento, TipoContrato, Direccion)
VALUES

(1, '74829163', 'Jose', 'Gutierrez', 'M', '1995-04-12', 'Indefinido', 'Av. Los Angeles 125'),
(2, '71638492', 'Maria', 'Lopez', 'F', '1998-08-21', 'Plazo fijo', 'Jr. Lima 240'),
(3, '76381945', 'Pedro', 'Sanchez', 'M', '1992-11-05', 'Indefinido', 'Av. Primavera 310'),
(4, '72946183', 'Rosa', 'Diaz', 'F', '2000-02-17', 'Plazo fijo', 'Calle San Martin 145'),
(5, '78152934', 'Luis', 'Morales', 'M', '1997-06-30', 'Indefinido', 'Av. Libertad 520'),

(6, '70482619', 'Carmen', 'Reyes', 'F', '1994-09-14', 'Plazo fijo', 'Jr. Union 180'),
(7, '75219386', 'Roberto', 'Flores', 'M', '1990-01-23', 'Indefinido', 'Av. Grau 420'),
(8, '73846192', 'Elena', 'Paredes', 'F', '1999-12-08', 'Plazo fijo', 'Calle Progreso 215'),
(9, '79521348', 'Oscar', 'Navarro', 'M', '1996-03-19', 'Indefinido', 'Av. San Juan 360'),
(10, '72193845', 'Diana', 'Castro', 'F', '2001-07-25', 'Plazo fijo', 'Jr. Ayacucho 190'),

(11, '76931582', 'Ricardo', 'Vega', 'M', '1993-05-11', 'Indefinido', 'Av. Central 480'),
(12, '71384926', 'Gabriela', 'Ramos', 'F', '1998-10-16', 'Plazo fijo', 'Calle Los Olivos 125'),
(13, '78462139', 'Alberto', 'Cruz', 'M', '1991-04-29', 'Indefinido', 'Jr. Tacna 270'),
(14, '73519284', 'Silvia', 'Aguilar', 'F', '1997-01-09', 'Plazo fijo', 'Av. Industrial 610'),
(15, '75831496', 'Manuel', 'Ortega', 'M', '1995-08-03', 'Indefinido', 'Calle Las Flores 155'),

(16, '70293841', 'Claudia', 'Mendoza', 'F', '2000-06-18', 'Plazo fijo', 'Jr. Ica 320'),
(17, '74619283', 'Francisco', 'Romero', 'M', '1994-12-27', 'Indefinido', 'Av. Principal 750'),
(18, '79031564', 'Teresa', 'Herrera', 'F', '1996-02-13', 'Plazo fijo', 'Calle San Pedro 230'),
(19, '72584193', 'Andres', 'Medina', 'M', '1999-09-07', 'Indefinido', 'Jr. Bolognesi 410'),
(20, '77261938', 'Monica', 'Silva', 'F', '1992-07-22', 'Plazo fijo', 'Av. Los Pinos 190'),

(21, '71829364', 'Hector', 'Campos', 'M', '1993-03-15', 'Indefinido', 'Calle Comercio 340'),
(22, '78394152', 'Natalia', 'Rios', 'F', '2001-11-20', 'Plazo fijo', 'Jr. Libertad 280'),
(23, '73918264', 'Eduardo', 'Peña', 'M', '1997-05-26', 'Indefinido', 'Av. Miraflores 560'),
(24, '76529183', 'Paola', 'Fuentes', 'F', '1995-10-02', 'Plazo fijo', 'Calle El Sol 175'),
(25, '70938416', 'Javier', 'Campos', 'M', '1990-08-31', 'Indefinido', 'Jr. Arequipa 390');

create table procesos (
	IdProceso int auto_increment primary key not null,
    NombreProceso VARCHAR(100) NOT NULL,
    Objetivo varchar(500) not null,
    FechaInicio date not null,
    FechaFin date not null,
	Estado varchar(10) not null check(Estado in('ACTIVO','INACTIVO'))  
    
);
INSERT INTO procesos
(IdProceso, NombreProceso, Objetivo, FechaInicio, FechaFin, Estado)
VALUES

(1, 'Deportes',
'Promover la actividad fisica, el bienestar y la integracion de los trabajadores mediante actividades deportivas.',
'2026-01-01', '2026-06-30', 'ACTIVO'),

(2, 'Seguridad',
'Velar por la seguridad de los trabajadores mediante la prevencion de riesgos y accidentes laborales.',
'2026-01-01', '2026-06-30', 'INACTIVO'),

(3, 'Primeros Auxilios',
'Garantizar la preparacion de los trabajadores para brindar atencion inmediata ante accidentes y emergencias.',
'2026-07-01', '2026-12-31', 'ACTIVO');

create table detalle_proceso(
	IdDetalleProceso int auto_increment primary key not null,
    IdProceso int not null,
    IdCandidato int not null,

    unique (IdProceso, IdCandidato),
    CONSTRAINT fk_idproceso_detallep FOREIGN KEY (IdProceso) REFERENCES procesos(IdProceso),
    CONSTRAINT fk_idcandidato_detallep FOREIGN KEY (IdCandidato) REFERENCES candidatos(IdCandidato)
);
INSERT INTO detalle_proceso
(IdDetalleProceso, IdProceso, IdCandidato)
VALUES
(1, 1, 1),
(2, 1, 2),
(3, 1, 3),

(4, 2, 4),
(5, 2, 5),
(6, 2, 6),

(7, 3, 7),
(8, 3, 8),
(9, 3, 9);

create table propuestas (
	IdPropuesta int auto_increment primary key not null,
    IdDetalleProceso int not null,
	Contexto varchar(500) not null,
    
    CONSTRAINT fk_iddetalleproceso_pro FOREIGN KEY (IdDetalleProceso) REFERENCES detalle_proceso(IdDetalleProceso)
);

CREATE TABLE votos (
    IdVoto INT AUTO_INCREMENT PRIMARY KEY,
    IdPersonal INT NOT NULL,
    IdProceso INT NOT NULL,
    IdCandidato INT NOT NULL,
    Puntos INT NOT NULL DEFAULT 1,

    UNIQUE (IdPersonal, IdProceso),

    CONSTRAINT fk_voto_personal FOREIGN KEY (IdPersonal) REFERENCES personales(IdPersonal),
    CONSTRAINT fk_voto_proceso_candidato FOREIGN KEY (IdProceso, IdCandidato) REFERENCES detalle_proceso(IdProceso, IdCandidato)
);
