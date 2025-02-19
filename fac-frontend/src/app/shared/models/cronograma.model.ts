import {Actividad} from 'src/app/core/services/saveStateService/StateInterface';

export interface cronogramaObj {
    proyectId?: string;
    ConvocatoriaId: string;
    actividades: Actividad[];
}
