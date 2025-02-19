const mongoose = require("mongoose");

// Define el esquema para la entidad Proyectos
const proyectosSchema = new mongoose.Schema({
  Convocatoria: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Convocatoria",
  },
  UserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UserId",
  },
  ProyectoBloqueado: Boolean,
  Seguimiento: Boolean,
  AgregarDetallesRubros: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      idRubro: String,
      PerfilDelInvestigador: String,
      Formacion: String,
      Experiencia: String,
      NombreDelInvestigador: String,
      RolDelInvestigador: String,
      HorasSemanales: String,
      DuracionEnMeses: String,
      tipoDeRubro: String,
      entidad: String,
      Descripcion: String,
      Justificacion: String,
      EntidadesCostos: Number,
      NombreRubro: String,
      listaRubros: [],
    },
    // Más objetos aquí si es necesario
  ],
  Entidades: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      nombre: String,
      nit: String,
      personaACargo: String,
      numeroDeContacto: String,
      email: String,
    },
    // Más objetos aquí si es necesario
  ],
  EquipoInvestigaciones: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      nombres: String,
      apellido: String,
      identificacion: Number,
      grado: String,
      cargo: String,
      dedicacion: String,
      grupos: String,
    },
    // Más objetos aquí si es necesario
  ],
  bibliografias: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      bibliografia: String,
    },
    // Más objetos aquí si es necesario
  ],
  estadoArte: String,
  grupos: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      nombreGrupo: String,
      lider: String,
      codigo: String,
      categoria: String,
      antiguedad: String,
      entidad: String,
    },
    // Más objetos aquí si es necesario
  ],
  informaciones: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      pregunta: String,
      impacto: String,
    },
    // Más objetos aquí si es necesario
  ],
  iniciarProyecto: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      comandante: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comandante",
      },
      nombreProyecto: String,
      telefonoGestor: Number,
      dependencia: String,
      email: String,
      gestor: String,
      lugar: String,
      duracion: Number,
      linea: String,
      modelo: String,
      programa: String,
      subprograma: String,
      avala: String,
      centroDeInvestigacion: String,
    },
    // Más objetos aquí si es necesario
  ],
  marcoConceptual: String,
  metodologia: String,
  objetivoGeneral: String,
  objetivosEspecificos: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      descr: String,
    },
    // Más objetos aquí si es necesario
  ],
  palabraClaves: String,
  resultadosEsperados: String,
  productosEsperados: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      tipoProducto: String,
      rubroRelacionado: String,
      descripcion: String,
      partFuerza: Number,
      partOtros: Number,
      subActividad: String,
    },
    // Más objetos aquí si es necesario
  ],
  resultadosPrevios: String,
  resumen: String,
  ValorTotal: Number,
  firmas: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      name: String,
      idQuienFirma: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "QuienFirma",
      },
      status: Boolean,
    },
    // Más objetos aquí si es necesario
  ],
  firmas_finalizar: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      name: String,
      idQuienFirma: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "QuienFirma",
      },
      status: Boolean,
    },
    // Más objetos aquí si es necesario
  ],
  preguntasFinalizacion: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      respuesta_preg_uno: String,
      respuesta_preg_dos: String,
      respuesta_preg_tres: String,
      respuesta_preg_cuatro: String,
      respuesta_preg_cinco: String,
      firma_jefeCentro: Boolean,
    },
    // Más objetos aquí si es necesario
  ],
  planteamiento: {
    planteamiento: String,
    enQueConsiste: String,
    porQueSeRequiere: String,
    paraQueDesarrollarlo: String,
    beneficiosFAC: String,
    utilidad: Number,
    inversion: Number,
  },
  riesgos: [
    {
      _id: mongoose.Schema.Types.ObjectId,
      descripcion: String,
      consecuencia: String,
      accion: String,
    },
    // Más objetos aquí si es necesario
  ],
  finalizado: Boolean,
  bienes_servicios: Boolean,
  date2: String,
  date_fin: Date,
  date: String,
  date_inicio: Date,
  preguntasBienesyServicios: [],
  observaciones_rubros: [],
  calificaciones: [],
  __v: Number,
});

// Crea el modelo utilizando el esquema definido
const Proyecto = mongoose.model("Proyecto", proyectosSchema);

module.exports = Proyecto;
