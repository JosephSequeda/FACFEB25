import { Convocatoria } from './convocatoria.interface';
import { LineaInvestigacion } from './lineas-de-investigacion.interface';

export interface Proyecto {
    [key: string]: any; 
    _id: string;
    Convocatoria: Convocatoria;
    UserId: string;
    ProyectoBloqueado: boolean;
    Seguimiento: boolean;
    AgregarDetallesRubros: AgregarDetallesRubros[];
    Entidades: Entidad[];
    EquipoInvestigaciones: EquipoInvestigacion[];
    bibliografias: Bibliografia[];
    estadoArte: string;
    grupos: Grupo[];
    informaciones: Informacion[];
    iniciarProyecto: IniciarProyecto[];
    marcoConceptual: string;
    metodologia: string;
    objetivoGeneral: string;
    objetivosEspecificos: ObjEspecifico[];
    resultadosEsperados: string;
    productosEsperados: ProductoEsperado[];
    resultadosPrevios: string;
    resumen: string;
    ValorTotal: number;
    firmas: Firma[];
    firmas_finalizar: Firma[];
    preguntasFinalizacion: Finalizacion[];
    planteamiento: Planteamiento;
    riesgos: Riesgo[];
    finalizado: boolean;
    bienes_servicios: boolean;
    date2: string;
    date_fin: Fecha;
    date: string;
    date_inicio: Fecha;
    calificaciones: Calificaciones[];
    __v: number;
    lineasInvestigacion?: LineaInvestigacion[];
  }

  export interface ID {
    $oid: string;
  }

  export interface Fecha {
    $date: string;
  }

  export interface AgregarDetallesRubros {
    Descripcion: string;
    DuracionEnMeses: number;
    EntidadesCostos: number;
    Experiencia: string;
    Formacion: string;
    HorasSemanales: number;
    Justificacion: string;
    NombreDelInvestigador: string;
    NombreRubro: string;
    PerfilDelInvestigador: PerfilInvestigador;
    RolDelInvestigador: string;
    idRubro: string;
    entidad: string;
    tipoDeRubro: string;
    TotalEfectivo: number;
    Cumplimiento: number;
    PresupuestoEjecutado: number;
    _id: string;
    listaRubros: ListaRubros[];
}

export interface ListaRubros {
    rubro: number;
    factura: any;
}

export interface PerfilInvestigador {
    experiencia: string;
    formacion: string;
    honorarioId: number;
    topeMaximo: number;
}

export interface Entidad {
    nombre: string;
    nit: string;
    personaACargo: string;
    numeroDeContacto: string;
    email: string;
}

export interface EquipoInvestigacion {
    nombres: string;
    apellido: string;
    identificacion: number;
    grupos: string;
    grado: string;
    dedicacion: string;
    cargo: string;
}

export interface Bibliografia {
    bibliografia: string;
}

export interface Grupo {
    numero: number;
    nombreGrupo: string;
    codigo: string;
    categoria: string;
    antiguedad: string;
    entidad: string;
    lider: string;
}

export interface Informacion {
    impacto: string;
    nInvestigacion: string;
    pregunta: string;
}

export interface IniciarProyecto {
    comandante: string;
    nombreProyecto: string;
    telefonoGestor: number;
    dependencia: string;
    email: string;
    gestor: string;
    lugar: string;
    duracion: number;
    linea: string;
    modelo: string;
    programa: string;
    subprograma: string;
    avala: string;
    centroDeInvestigacion: string;
    gestorId: string;
}

export interface ObjEspecifico {
    descr: string;
}

export interface ProductoEsperado {
    descripcion: string;
    partFuerza: number;
    partOtros: number;
    rubroRelacionado: string;
    tipoProducto: string;
    subActividad: string; 
}

export interface Firma {
    name: string;
    idQuienFirma: string;
    status: boolean;
    date: Date;
}

export interface Finalizacion {
    respuesta_preg_uno: string;
    respuesta_preg_dos: string;
    respuesta_preg_tres: string;
    respuesta_preg_cuatro: string;
    respuesta_preg_cinco: string;
    firma_jefeCentro: Boolean,
}

export interface Planteamiento {
    planteamiento: string;
    enQueConsiste: string;
    porQueSeRequiere: string;
    paraQueDesarrollarlo: string;
    beneficiosFAC: string;
    utilidad: number;
    inversion: number;
}

export interface Riesgo {
    descripcion: string;
    consecuencia: string;
    accion: string;
}

export interface Calificaciones {
    idEv: string;
    ValorParcial: number;
    Evaluado: boolean;
    Valores: {
        vlrequipo: number;
        vlrestado: number;
        vlrmarco: number;
        vlrobjEspecifico: number;
        vlrobjGeneral: number;
        vlrpalabrasClaves: number;
        vlrproyecto: number;
        vlrresumen: number;
        vlrunidadependencia: number;
    };
}

export interface Actividad {
    _id: string;
    idUnicoTare: number;
    nombreAct: string;
    objetivo: string;
    predecesora: Predecesora;
    subActividad: SubActividad[];
}

export interface Predecesora {
    id: string;
    name: string;
}

export interface SubActividad {
    _id: string,
    nombreSub: string;
    fechaInicio: Date;
    fechaFinal: Date;
    avance: number;
    fechaReal: Date;
    Desface: number;
}

export interface palabraClaves {
    palabra: string;
}