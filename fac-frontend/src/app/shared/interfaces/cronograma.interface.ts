export interface Cronograma {
    ConvocatoriaId: string;    
    projectId: string;  // Se corrigió de 'proyectId' a 'projectId'
    actividades: Actividad[];
    __v: number;
  }

  export interface CronogramaResponse {
    cronogramas: CronogramaResponseObject;
}

export interface CronogramaResponseObject {
    ConvocatoriaId: string;
    actividades: ActividadResponse[];
    proyectId: string;
}

export interface ActividadResponse {
    nombreAct: string;
    objetivo: string;
}
  
  interface Actividad {
    _id: Oid;
    idUnicoTare: number;
    nombreAct: string;
    objetivo: string;
    subActividad: SubActividad[];
  }
  
  interface SubActividad {
    _id: Oid;
    nombreSub: string;
    fechaInicio: Fecha;
    fechaFinal: Fecha;
    fechaReal: Fecha;
  }
  
  interface Oid {
    $oid: string;
  }
  
  interface Fecha {
    $date: string;
  }
  