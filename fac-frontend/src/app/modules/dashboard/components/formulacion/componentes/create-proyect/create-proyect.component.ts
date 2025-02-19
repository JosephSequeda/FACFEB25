import {Component, OnInit} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {ActivatedRoute,  Router} from '@angular/router';
import { switchMap } from 'rxjs/operators';
import {
    Proyect,
    AgregarDetallesRubros,
    informacion,
    EquipoInvestigacion,
    iniciarProyecto,
    bibliografia, FirmasInterface, preguntasFinalizacionInterface, /*preguntasBienesInterface*/
} from 'src/app/shared/models/project.model';

import {ProjectService} from 'src/app/core/services/project.service';
import {AuthStorageService} from 'src/app/core/services/storage/auth-storage/auth-storage.service';
import {Api} from 'src/app/environments/environment'

import {VistaFormulacionComponent, VistaFormulacionData} from '../vista-formulacion/vista-formulacion.component';
import {InstructivosService} from 'src/app/core/services/FormIns.service';
import {cronogramaObj} from 'src/app/shared/models/cronograma.model';
import {cronogramaService} from 'src/app/core/services/cronograma.service';
import {SaveStateService} from 'src/app/core/services/saveStateService/save-state.service';
import {Actividad, CuartoPaso, Entidad, Grupo, PrimerPaso, SegundoPaso, StateInterface, TercerPaso} from 'src/app/core/services/saveStateService/StateInterface';
import { firstValueFrom } from 'rxjs';
import { MensajeService } from 'src/app/core/services/mensaje.service';
import { AuthService } from 'src/app/core/services/auth.service';
import { UsersService } from 'src/app/core/services/users.service';

export interface file {
    NombreArchivo: string;
    suma: number[];
}

@Component({
    selector: 'app-create-proyect',
    templateUrl: './create-proyect.component.html',
    styleUrls: ['./create-proyect.component.scss']
})
export class CreateProyectComponent implements OnInit {
    public aceptoTerminos = false;
    public ProyectoNuevo!: Proyect;
    public IdProyec!: string | null;
    public Val = false;
    public AgregarDetalles!: AgregarDetallesRubros[];
    public informaciones!: informacion[];
    public Entidades!: Entidad[];
    public EquipoInvestigaciones!: EquipoInvestigacion[];
    public Grupos!: Grupo[];
    public iniciarProyecto!: iniciarProyecto;
    public bibliografia!: bibliografia[];
    public UserId!: string;
    public Actividades!: Actividad[];
    public hasError = false;
    public messageError = '';
    public firmas!: FirmasInterface[];
    public firmas_finalizar!: FirmasInterface[];
    public preguntasFinalizacion!: preguntasFinalizacionInterface[];

    private usuario;

    private state!: StateInterface;

    constructor(
        private projectService: ProjectService,
        public dialog: MatDialog,
        private auth: AuthStorageService,
        private rutaActiva: ActivatedRoute,
        private instructivosService: InstructivosService,
        private saveStateService: SaveStateService,
        private router: Router,
        private cronogramaService: cronogramaService,        
        private mensajeService: MensajeService,
        private authService: AuthService, 
        private users: UsersService, ) {
    }


    mostrarError(mensaje: string) {
        const toastBody = document.querySelector('.toast-body');
        if (toastBody) {
          toastBody.textContent = mensaje;
        }
    
        const toastElement = document.getElementById('errorToast');
        if (toastElement) {
            toastElement.classList.add('show', 'alert-danger');  // Agrega la clase custom-toast aquí
          setTimeout(() => {
            toastElement.classList.remove('show', 'alert-danger');  // También quita la clase custom-toast aquí
          }, 8000);  // Ajusta el tiempo de visualización según sea necesario
        }
    }


    private obtener_usuario_sin_cache(): void {

    }
    

    ngOnInit(): void {
        this.authService.getUserRole().pipe(
            switchMap(data => {
              return this.users.getById(data.user._id);
            })
          ).subscribe({
            next: user => {
              this.usuario = user;            
            },
            error: error => {
              console.error('Error obteniendo información del usuario', error);
            }
          });
          
        this.saveStateService.resetState;
        this.IdProyec = localStorage.getItem('IdProyec');        
        this.state = this.saveStateService.getState();        
        if (this.IdProyec !== null) {
            this.Val = true;            
        }
    }

    private crearObjetoProyectoNuevo(): Proyect {
        const { id } = this.rutaActiva.snapshot.params;
    
        if (!this.state) {
            throw new Error("State is not defined.");
        }
    
        const { primerPaso, segundoPaso, tercerPaso, cuartoPaso } = this.state;
    
        // Verificar cada paso del estado
        if (!primerPaso) {
            this.mostrarError("¡Oops! 🙊 Parece que falta alguna información en el formulario del Primer Paso. Por favor, revísalo y completa los campos necesarios. 🖊️👍");
        }
    
        if (!segundoPaso) {
            this.mostrarError("¡Oops! 🙊 Parece que falta alguna información en el formulario del Segundo Paso. Por favor, revísalo y completa los campos necesarios. 🖊️👍");            
        }
    
        if (!tercerPaso) {
            this.mostrarError("¡Oops! 🙊 Parece que falta alguna información en el formulario del Tercer Paso. Por favor, revísalo y completa los campos necesarios. 🖊️👍");
        }
    
        if (!cuartoPaso) {
            this.mostrarError("¡Oops! 🙊 Parece que falta alguna información en el formulario del Cuarto Paso. Por favor, revísalo y completa los campos necesarios. 🖊️👍");
        }        
        
        const UserId = this.usuario._id;

        this.Actividades = tercerPaso.actividades ?? [];
    
        const resumen = localStorage.getItem('resumen');
        if (!resumen) {
            this.mostrarError("¡Oops! 🙊 Parece que el Resumen no está definido. Por favor, asegúrate de completarlo en el formulario correspondiente. 🖊️👍");
        }
    
        return {
            Convocatoria: id,
            UserId:UserId,
            ProyectoBloqueado: false,
            Seguimiento: false,
            AgregarDetallesRubros: tercerPaso.componentePresupuestal?.personalCientifico ?? [],
            Entidades: tercerPaso.componentePresupuestal?.entidades ?? [],
            EquipoInvestigaciones: JSON.parse(localStorage.getItem('equipoInvestigacion') ?? "[]"),
            bibliografias: JSON.parse(localStorage.getItem('bibliografia') ?? "[]"),
            estadoArte: localStorage.getItem('estadoArte') ?? "",
            grupos: segundoPaso.listaDeGrupos,
            informaciones: JSON.parse(localStorage.getItem('informacion') ?? "[]"),
            iniciarProyecto: primerPaso,
            marcoConceptual: localStorage.getItem('marcoConceptual') ?? "",
            metodologia: localStorage.getItem('metodologia') ?? "",
            objetivoGeneral: cuartoPaso.objetivo?.objetivoGeneral,
            objetivosEspecificos: cuartoPaso.objetivo?.objetivosEspecificos,
            palabraClaves: JSON.parse(localStorage.getItem('palabraClaves') ?? "[]"),
            resultadosEsperados: localStorage.getItem('resultadosEsperados') ?? "",
            productosEsperados: JSON.parse(localStorage.getItem('productosEsperados') ?? "[]"),
            resultadosPrevios: localStorage.getItem('resultadosPrevios') ?? "",
            resumen: resumen,  // Usando el valor de resumen que verificamos anteriormente
            ValorTotal: 0,
            firmas: this.createFirmasInterface(UserId ?? '', this.getInvestigadorId() ?? '', primerPaso.comandante ?? '', primerPaso.gestorId ?? ''),
            firmas_finalizar: this.createFirmasInterface(UserId ?? '', this.getInvestigadorId() ?? '', primerPaso.comandante ?? '', primerPaso.gestorId ?? ''),
            preguntasFinalizacion: this.createRespuestasInterface(),
            planteamiento: cuartoPaso.planteamiento,
            riesgos: cuartoPaso.riesgos
        };
    }

    
    private async validarPasos(primerPaso: PrimerPaso, segundoPaso: SegundoPaso): Promise<void> {
        
        this.validarPaso(primerPaso, 'Falta información Ve al paso Iniciar el Proyecto');

        this.validarPaso(segundoPaso, 'Falta la información Ve al paso Componente Cientifico');

        let objetivoGeneral= this.state.cuartoPaso.objetivo;
        
        let objetivosEspecificos= objetivoGeneral.objetivosEspecificos.length;

        let planteamiento= this.state.cuartoPaso.planteamiento;

        let lriesgos = this.state.cuartoPaso.riesgos;

        let bibliografia  = localStorage.getItem('bibliografia')?.length;

        let equipoInvestigacion  = localStorage.getItem('equipoInvestigacion')?.length;

        let productosEsperados  = localStorage.getItem('productosEsperados')?.length;

        let estadoArte = localStorage.getItem('estadoArte');

        let marcoConceptual = localStorage.getItem('marcoConceptual');

        let metodologia = localStorage.getItem('metodologia');

        let resultadosEsperados = localStorage.getItem('resultadosEsperados');

        let resultadosPrevios = localStorage.getItem('resultadosPrevios');    
        
        let resumen = localStorage.getItem('resumen');

        let actividades =(this.state.tercerPaso.actividades ?? []).length;

        let informacion = localStorage.getItem('informacion');

        const checks = [

            {
                condition: !equipoInvestigacion,
                errorMessage: '¡Oops! 🙊 Parece que no has definido el Equipo de Investigacion',
            },

            {
                condition: !objetivoGeneral?.objetivoGeneral,
                errorMessage: "¡Oops! 🙊 Parece que no definiste el Objetivo General.",
            },

            {
                condition: !objetivosEspecificos,
                errorMessage: "¡Oops! 🙊 Parece que no definiste los Objetivos Especificos.",
            }, 

            {
                condition: !informacion.length,
                errorMessage: '¡Oops! 🙊 Parece que no has definido la Informacion del proyecto',
            },

            {
                condition: typeof planteamiento === 'undefined',
                errorMessage: '¡Oops! 🙊 Parece que no has definido el planteamiento del proyecto',
            },

            {
                condition: !planteamiento || !planteamiento.enQueConsiste,
                errorMessage: "¡Oops! 🙊 No definiste En que consiste tu proyecto. Por favor, asegúrate de completarlo en el formulario Tercer Paso - Composicion - Planteamiento de problema 🖊️👍",                
            },            
            {
                condition: !planteamiento || !planteamiento.porQueSeRequiere,
                errorMessage: "¡Oops! 🙊 No definiste Por Que Se Requiere? tu proyecto. Por favor, asegúrate de completarlo en el formulario Tercer Paso - Composicion - Planteamiento de problema 🖊️👍",                                
            },

            {
                condition: !planteamiento || !planteamiento.paraQueDesarrollarlo,
                errorMessage: "¡Oops! 🙊 No definiste Por Que Desarrollar tu proyecto?. Por favor, asegúrate de completarlo en el formulario Tercer Paso - Composicion - Planteamiento de problema 🖊️👍",                            
            },

            {
                condition: !planteamiento || !planteamiento?.beneficiosFAC,
                errorMessage: "¡Oops! 🙊 Parece que los Beneficios no estan definidos. Por favor, asegúrate de completarlo en el formulario Tercer Paso - Composicion - Planteamiento de problema 🖊️👍",
            },    

            {
            condition: !planteamiento || !planteamiento.utilidad,
            errorMessage: "¡Oops! 🙊 No definiste La utilidad de tu proyecto?. Por favor, asegúrate de completarlo en el formulario Tercer Paso - Composicion - Planteamiento de problema 🖊️👍",    
            },
            {   
            condition: !planteamiento || !planteamiento.inversion,
            errorMessage: "¡Oops! 🙊 No definiste La inversion de tu proyecto?. Por favor, asegúrate de completarlo en el formulario Tercer Paso - Composicion - Planteamiento de problema 🖊️👍",                
            }, 
            {   
                condition: !lriesgos,
                errorMessage: "¡Oops! 🙊 No definiste Los Riesgos",                
            },

            {
                condition: !resumen,
                errorMessage: '¡Oops! 🙊 Parece que no has definido el Resumen',
            },
              
            {
                condition: !marcoConceptual,
                errorMessage: '¡Oops! 🙊 Parece que no has definido el Marco Conceptual',
            },

            {
                condition: !metodologia,
                errorMessage: '¡Oops! 🙊 Parece que no has definido La Metodologia',
            },
            
            {
                condition: !estadoArte,
                errorMessage: '¡Oops! 🙊 Parece que no has definido el Estado del Arte',
            },

            {
                condition: !resultadosEsperados,
                errorMessage: '¡Oops! 🙊 Parece que no has definido los Resultados Esperados',
            },

            {
                condition: !resultadosPrevios,
                errorMessage: '¡Oops! 🙊 Parece que no has definido Resultados Previos',
            },
            
            {
                condition: !bibliografia,
                errorMessage: '¡Oops! 🙊 Parece que no has definido la bibliografia',
            },

            {
                condition: !actividades,
                errorMessage: '¡Oops! 🙊 Parece que no has definido las actividades',
            },

            {
                condition: !productosEsperados,
                errorMessage: '¡Oops! 🙊 Parece que no has definido una lista de productos Esperados',
            },        
            
            ];

            for (const check of checks) 
            {
                if (check.condition) 
                {
                    this.mostrarError(check.errorMessage);
                    this.mensajeService.showError(check.errorMessage);
                    throw new Error(check.errorMessage);
                }
            }

    }


    private obtenerDatosLocalStorage() {
        return {
            bibliografia: localStorage.getItem('bibliografia'),
            equipoInvestigacion: localStorage.getItem('equipoInvestigacion'),
            productosEsperados: localStorage.getItem('productosEsperados'),
            estadoArte: localStorage.getItem('estadoArte'),
            marcoConceptual: localStorage.getItem('marcoConceptual'),
            metodologia: localStorage.getItem('metodologia'),
            resultadosEsperados: localStorage.getItem('resultadosEsperados'),
            resultadosPrevios: localStorage.getItem('resultadosPrevios'),
            resumen: localStorage.getItem('resumen'),
            informacion: localStorage.getItem('informacion')
        };
    }


    private validarPaso(paso: any, mensajeError: string) {
        if (!paso) {
            this.mensajeService.showError(mensajeError);
            this.mostrarError(mensajeError);
            throw new Error(mensajeError);
        }
    }

    public async crearProyecto(): Promise<void> {
        try {
            this.state = this.saveStateService.getState();
            const { primerPaso, segundoPaso} = this.state;
            await this.validarPasos(primerPaso, segundoPaso);
    
            const proyectoNuevo = this.crearObjetoProyectoNuevo();
            await this.agregarProyecto(proyectoNuevo);
    
        } catch (error) {
            console.error('Error:', error);
            this.messageError = 'Falta información, revisa el formulario';
            this.hasError = true;
        }
    }
    

    private async agregarProyecto(proyectoNuevo: Proyect) {
        try {
            const actividades = this.state.tercerPaso.actividades;
            const responseCreateProject = await firstValueFrom(this.projectService.add(proyectoNuevo));
            const proyectId = responseCreateProject.Proyecto._id;
            const ConvocatoriaId = proyectoNuevo.Convocatoria ?? '';
            const cronograma: cronogramaObj = { ConvocatoriaId, proyectId, actividades };
            
            const cronogramaResponse = await firstValueFrom(this.cronogramaService.add(cronograma));
            
            await Promise.all(this.auth.getFile().map((element: { file: any; name: string | Blob | String | undefined; NombreDoc: string | Blob; }) => {
                const formData = new FormData();
                const fileSelected = element.file;
                if (proyectId !== undefined) {
                    formData.append('CodigoPr', proyectId);
                }
                
                if (element.name !== undefined) {
                    formData.append('NombreTipo', String(element.name));
                    formData.append('file', fileSelected, String(element.name));
                }
                
                if (element.NombreDoc !== undefined) {
                    formData.append('NombreDoc', element.NombreDoc);
                }
                formData.append('NombreArchivo', Api.api + element.name + proyectId + '.' + fileSelected.type.split('/')[1]);
                return firstValueFrom(this.instructivosService.uploadFile(formData));
            }));

            const dialogResult = await firstValueFrom(
                this.dialog.open(VistaFormulacionComponent, {
                    data: {
                        idProyecto: proyectId,
                        evaluar: false
                    }
                }).afterClosed()
            );
            
            this.cleanLocalStorage();
            
        } catch (error) {
            console.error('Error:', error);
        }
    }
    


    public upDate(): void {
        this.state = this.saveStateService.getState();
        const cv = this.rutaActiva.snapshot.params;
        const Convocatoria = cv["id"];

        this.AgregarDetalles = JSON.parse(localStorage.getItem('AgregarDetallesRubros') || '[]');
        this.Entidades = JSON.parse(localStorage.getItem('Entidades') || '[]');
        this.informaciones = JSON.parse(localStorage.getItem('informacion') || '[]');
        this.EquipoInvestigaciones = JSON.parse(localStorage.getItem('equipoInvestigacion') || '[]');
        this.Grupos = JSON.parse(localStorage.getItem('grupos') || '[]');
        this.iniciarProyecto = JSON.parse(localStorage.getItem('iniciarProyecto') || '{}');
        this.bibliografia = JSON.parse(localStorage.getItem('bibliografia') || '[]');        
        this.UserId = this.auth.getUserId();

        this.ProyectoNuevo = {
            UserId: this.UserId,
            Convocatoria,
            ProyectoBloqueado: false,
            AgregarDetallesRubros: this.AgregarDetalles,
            Entidades: this.Entidades,
            EquipoInvestigaciones: this.EquipoInvestigaciones,
            bibliografias: this.bibliografia,
            estadoArte: localStorage.getItem('estadoArte') ?? undefined,            
            grupos: localStorage.getItem('grupos') ? JSON.parse(localStorage.getItem('grupos') as string) : null,
            informaciones: this.informaciones,
            iniciarProyecto: this.iniciarProyecto,
            marcoConceptual: localStorage.getItem('marcoConceptual')?? undefined,
            metodologia: localStorage.getItem('metodologia')?? undefined,            
            objetivoGeneral: this.state?.cuartoPaso?.objetivo?.objetivoGeneral,
            objetivosEspecificos: this.state?.cuartoPaso?.objetivo?.objetivosEspecificos,            
            resultadosEsperados: localStorage.getItem('resultadosEsperados')?? undefined,
            palabraClaves: JSON.parse(localStorage.getItem('palabraClaves') ?? '[]'),
            productosEsperados: JSON.parse(localStorage.getItem('productosEsperados') ?? '[]'),            
            resultadosPrevios: localStorage.getItem('resultadosPrevios')?? undefined,
            resumen: localStorage.getItem('resumen')?? undefined,
            ValorTotal: 0
        };

        if (this.informaciones != null) {
            const projectIdFromLocalStorage = localStorage.getItem('IdProyec') ?? '';
            this.projectService.update(projectIdFromLocalStorage, this.ProyectoNuevo).subscribe(r => {
                const idProject = r.Proyecto._id;
                this.auth.getFile().forEach((element: { file: any; name: string | Blob | String | undefined; NombreDoc: string | Blob; }) => {                
                    const formData = new FormData();
                    formData.append('CodigoPr', idProject);
                    formData.append('NombreTipo', element.name as string);
                    const file = element.file;
                    formData.append('file', file, element.name as string);
                    formData.append('NombreDoc', element.NombreDoc);
                    formData.append('NombreArchivo', Api.api + element.name + idProject + '.' + file.type.split('/')[1]);

                    this.instructivosService.uploadFile(formData).subscribe((res) => {
                    });
                });

                this.auth.setFileC();
                const datos: VistaFormulacionData = {
                    idProyecto: idProject,
                    evaluar: false,
                    valor: undefined,
                    Evaluado: false
                };
                const dialogRef = this.dialog.open(VistaFormulacionComponent, {
                    data: datos
                });
            });
            this.cleanLocalStorage();
        }
    }

    public closeAlert(): void {
        this.hasError = false;
        this.messageError = '';
    }

    createFirmasInterface(investigador: string, investigadorPrincipal: string, comandante: string, gestor: string): FirmasInterface[] {
        return [
            {
                name: 'Investigador',
                idQuienFirma: investigador,
                status: false,
            },
            {
                name: 'Investigador Principal',
                idQuienFirma: investigadorPrincipal,
                status: false,
            },
            {
                name: 'Comandante',
                idQuienFirma: comandante,
                status: false,
            },
            {
                name: 'GestorACTI',
                idQuienFirma: gestor,
                status: false,
            }
        ];
    }

    createRespuestasInterface(): preguntasFinalizacionInterface[] {
        return [
            {
                respuesta_preg_uno: 'N/A',
                respuesta_preg_dos: 'N/A',
                respuesta_preg_tres: 'N/A',
                respuesta_preg_cuatro: 'N/A',
                respuesta_preg_cinco: 'N/A',
                firma_jefeCentro: false,
            },
        ];
    }

    private getInvestigadorId(): string | undefined {
        if (!this.state.segundoPaso || !this.state.segundoPaso.equipoDeInvestigacion) {
            return undefined;
        }
    
        const investigador = this.state.segundoPaso.equipoDeInvestigacion
            .find(investigador => investigador.cargo === 'Investigador principal');
    
        return investigador ? investigador.investigadorId : undefined;
    }
    

    private cleanLocalStorage(): void {    
        const permissions = localStorage.getItem('permissions');
        const token = localStorage.getItem('token');
        localStorage.clear();

        // Restaurar las claves que deseas conservar
        if (permissions !== null) {
        localStorage.setItem('permissions', permissions);
        }
        if (token !== null) {
        localStorage.setItem('token', token);
        }            
        this.router.navigate(['/dashboard']);
    }
}
