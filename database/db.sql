create database SOLPERU;
use SOLPERU;

create table candidatos (
	IdCandidato int auto_increment primary key not null,
    Nombre varchar(100) not null,
    Apellido varchar(100) not null,
    Eslogan VARCHAR(200) not null
);

CREATE TABLE votos (
    IdVoto int auto_increment primary key not null,
    IdCandidato int not null,
    Puntos int not null,
    CONSTRAINT fk_idcandidato_votos FOREIGN KEY (IdCandidato) REFERENCES candidatos(IdCandidato)
);

create table personales (
	IdPersonal int auto_increment primary key not null,
    Nombre varchar(100) not null,
    Apellido varchar(100) not null,
    Genero char(1) not null check(genero in ('F', 'M')),
    FechaNacimiento date not null,
    TipoContrato VARCHAR(100) not null,
    Direccion varchar(100)
    
);

create table procesos (
	IdProceso int auto_increment primary key not null,
	Estado varchar(10) not null check(Estado in('ACTIVO','INACTIVO'))  
    
);

create table detalle_proceso(
	IdDetalleProceso int auto_increment primary key not null,
    IdProceso int unique not null,
    IdCandidato int unique not null,

    CONSTRAINT fk_idproceso_detallep FOREIGN KEY (IdProceso) REFERENCES procesos(IdProceso),
    CONSTRAINT fk_idcandidato_detallep FOREIGN KEY (IdCandidato) REFERENCES candidatos(IdCandidato)
);

create table propuestas (
	IdPropuesta int auto_increment primary key not null,
    IdDetalleProceso int not null,
	Contexto varchar(500) not null,
    
    CONSTRAINT fk_iddetalleproceso_pro FOREIGN KEY (IdDetalleProceso) REFERENCES detalle_proceso(IdDetalleProceso)
);

