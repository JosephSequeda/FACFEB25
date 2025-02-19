import { Convocatoria } from "./convocatoria.interface";

export interface LineaInvestigacion {
    _id?: string;
    descr?: string;
    Convocatoria?:Convocatoria;
}