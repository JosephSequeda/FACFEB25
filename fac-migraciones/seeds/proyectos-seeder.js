const { connectDatabase, disconnectDatabase } = require("../utils/db.js");
const Proyecto = require("../src/models/proyectos.js"); // Asegúrate de que la ruta sea correcta
const Convocatoria = require("../src/models/convocatoria.js");
const User = require("../src/models/user.js");

//antes de crear un proyecto debe tener los centros de investigacion listos

// Función para sembrar el proyecto
async function seedProyecto() {
  try {
    // Conectar a la base de datos
    await connectDatabase();
    // Define los datos del proyecto

    // Obtener los usuarios creados
    const usuarios = await User.find();

    const convocatorias = await Convocatoria.find();

    const proyectoData = {
      Convocatoria: convocatorias[0]._id, // id de la convocatoria
      UserId: usuarios[1]._id, //usuario con rol de investigador
      ProyectoBloqueado: false,
      Seguimiento: false,
      AgregarDetallesRubros: [
        {
          idRubro: "621512ab16b44b00163fe47f",
          PerfilDelInvestigador: usuarios[5]._id,
          Formacion: "Maestria",
          Experiencia: "37 a 48 meses",
          NombreDelInvestigador: "LUISA FERNANDA MOLINA CARVAJAL",
          RolDelInvestigador: "Maestria",
          HorasSemanales: "43",
          DuracionEnMeses: "3",
          tipoDeRubro: "Efectivo",
          entidad: "INSTITUCION SALUD Y VIDA",
          Descripcion: "DESCRIPCION SE NECESITA",
          Justificacion: "JUSTIFICACION SE NECESITA",
          EntidadesCostos: 37571250,
          NombreRubro: "Personal Científico",
          listaRubros: [],
        },
        {
          idRubro: "621512ab16b44b00163fe480",
          PerfilDelInvestigador: "",
          Formacion: "",
          Experiencia: "",
          NombreDelInvestigador: "",
          RolDelInvestigador: "",
          tipoDeRubro: "Especie",
          entidad: "Fuerza Aérea Colombiana",
          HorasSemanales: "0",
          DuracionEnMeses: "3",
          Descripcion: "ESTA ES UNA DESCRIPCION DE PRUEBA",
          Justificacion: "ESTA ES UNA JUSTIFICACION",
          EntidadesCostos: 27000,
          NombreRubro: "Servicios Técnicos",
          listaRubros: [],
        },
      ],
      Entidades: [
        {
          nombre: "Fuerza Aérea Colombiana",
          nit: "899999102",
          personaACargo: "General Ramsés Rueda Rueda",
          numeroDeContacto: "(601) 3159800 ext 60015-60016",
          email: "atencionusuario@fac.mil.co",
        },
        {
          nombre: "INSTITUCION SALUD Y VIDA",
          nit: "12345",
          personaACargo: "MARLON BRANDON",
          numeroDeContacto: "3220201122",
          email: "MARLON@GMAIL.COM",
        },
      ],
      /// para que lo registre en los usuarios
      EquipoInvestigaciones: [
        {
          nombres: "KELLY BERMANNURY",
          apellido: "GALLEGO LEON",
          identificacion: 52098984,
          grado: "5",
          cargo: "Investigador principal",
          dedicacion: "5",
          grupos: "grupo de poder",
        },
      ],
      bibliografias: [
        {
          bibliografia: "google.com",
        },
        {
          bibliografia: "facebook.com",
        },
      ],
      estadoArte: "este es el estado del arte",
      grupos: [
        {
          nombreGrupo: "grupo de poder",
          lider: "Sergio Domínguez",
          codigo: "123",
          categoria: "A",
          antiguedad: "2",
          entidad: "salud",
        },
      ],
      informaciones: [
        {
          pregunta: "es viable construir un tren",
          impacto: "ninguno",
        },
      ],
      iniciarProyecto: [
        {
          comandante: usuarios[3]._id, // aqui firma el comandante
          nombreProyecto: "PROYECTO X",
          telefonoGestor: "3213321222",
          dependencia: "unidad x",
          email: "MarlaTorres@gmail.com",
          gestor: "Marla Torres",
          lugar: "BOGOTA",
          duracion: 3,
          linea: "gestión del riesgo",
          modelo: "Aplicada",
          programa: "Apoyo a la Misión",
          subprograma: "Proyectos de Desarrollo Espacial",
          avala: "CT. DIEGO ERNESTO CORTÉS GUAJE",
          centroDeInvestigacion: "CIAEC",
        },
      ],
      marcoConceptual: "este es un marco conceptual",
      metodologia: "esta es la metodologia del proyecto",
      objetivoGeneral: "objetivo general",
      objetivosEspecificos: [
        {
          descr: "objetivo especifico",
        },
      ],
      resultadosEsperados: "estos son los resultados esperados",
      productosEsperados: [
        {
          tipoProducto:
            "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
          rubroRelacionado: "Servicios Técnicos",
          descripcion: "DESCRIPCION DE REGISTRO DE PRODUCTO",
          partFuerza: 80,
          partOtros: 20,
          subActividad: "COMER",
        },
      ],
      resultadosPrevios: "estos son los resultados previos",
      resumen: "este es un resumen del proyecto",
      ValorTotal: 0,
      firmas: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      firmas_finalizar: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      preguntasFinalizacion: [
        {
          respuesta_preg_uno: "N/A",
          respuesta_preg_dos: "N/A",
          respuesta_preg_tres: "N/A",
          respuesta_preg_cuatro: "N/A",
          respuesta_preg_cinco: "N/A",
          firma_jefeCentro: false,
        },
      ],
      planteamiento: {
        planteamiento: "plantenamiento del problema",
        enQueConsiste: "en que consiste",
        porQueSeRequiere: "porque se requiere",
        paraQueDesarrollarlo: "porque si",
        beneficiosFAC: "muichos",
        utilidad: 999,
        inversion: 5,
      },
      riesgos: [
        {
          descripcion: "descripcion del riesgo",
          consecuencia: "consecuencias del riesgo",
          accion: "accion sugerida",
        },
      ],
      finalizado: false,
      bienes_servicios: false,
      date2: "23-12-2023",
      date_fin: "2023-12-23T17:26:18.802Z",
      date: "23-9-2023",
      date_inicio: "2023-09-23T17:26:18.802Z",
      preguntasBienesyServicios: [],
      observaciones_rubros: [],
      calificaciones: [],
      __v: 0,
    };

    const proyecto2Data = {
      Convocatoria: convocatorias[1]._id, // id de la convocatoria
      UserId: usuarios[1]._id, //usuario con rol de investigador
      ProyectoBloqueado: false,
      Seguimiento: false,
      AgregarDetallesRubros: [
        {
          idRubro: "621512ab16b44b00163fe47f",
          PerfilDelInvestigador: usuarios[5]._id,
          Formacion: "Maestria",
          Experiencia: "37 a 48 meses",
          NombreDelInvestigador: "LUISA FERNANDA MOLINA CARVAJAL",
          RolDelInvestigador: "Maestria",
          HorasSemanales: "43",
          DuracionEnMeses: "3",
          tipoDeRubro: "Efectivo",
          entidad: "INSTITUCION SALUD Y VIDA",
          Descripcion: "DESCRIPCION SE NECESITA",
          Justificacion: "JUSTIFICACION SE NECESITA",
          EntidadesCostos: 37571250,
          NombreRubro: "Personal Científico",
          listaRubros: [],
        },
        {
          idRubro: "621512ab16b44b00163fe480",
          PerfilDelInvestigador: "",
          Formacion: "",
          Experiencia: "",
          NombreDelInvestigador: "",
          RolDelInvestigador: "",
          tipoDeRubro: "Especie",
          entidad: "Fuerza Aérea Colombiana",
          HorasSemanales: "0",
          DuracionEnMeses: "3",
          Descripcion: "ESTA ES UNA DESCRIPCION DE PRUEBA",
          Justificacion: "ESTA ES UNA JUSTIFICACION",
          EntidadesCostos: 27000,
          NombreRubro: "Servicios Técnicos",
          listaRubros: [],
        },
      ],
      Entidades: [
        {
          nombre: "Fuerza Aérea Colombiana",
          nit: "899999102",
          personaACargo: "General Ramsés Rueda Rueda",
          numeroDeContacto: "(601) 3159800 ext 60015-60016",
          email: "atencionusuario@fac.mil.co",
        },
        {
          nombre: "INSTITUCION SALUD Y VIDA",
          nit: "12345",
          personaACargo: "MARLON BRANDON",
          numeroDeContacto: "3220201122",
          email: "MARLON@GMAIL.COM",
        },
      ],
      EquipoInvestigaciones: [
        {
          nombres: "KELLY BERMANNURY",
          apellido: "GALLEGO LEON",
          identificacion: 52098984,
          grado: "5",
          cargo: "Investigador principal",
          dedicacion: "5",
          grupos: "grupo de poder",
        },
      ],
      bibliografias: [
        {
          bibliografia: "google.com",
        },
        {
          bibliografia: "facebook.com",
        },
      ],
      estadoArte: "este es el estado del arte",
      grupos: [
        {
          nombreGrupo: "grupo de poder",
          lider: "Sergio Domínguez",
          codigo: "123",
          categoria: "A",
          antiguedad: "2",
          entidad: "salud",
        },
      ],
      informaciones: [
        {
          pregunta: "es viable construir un tren",
          impacto: "ninguno",
        },
      ],
      iniciarProyecto: [
        {
          comandante: usuarios[3]._id, // aqui firma el comandante
          nombreProyecto: "PROYECTO B",
          telefonoGestor: "3213321222",
          dependencia: "unidad x",
          email: "MarlaTorres@gmail.com",
          gestor: "Marla Torres",
          lugar: "BOGOTA",
          duracion: 3,
          linea: "gestión del riesgo",
          modelo: "Aplicada",
          programa: "Apoyo a la Misión",
          subprograma: "Proyectos de Desarrollo Espacial",
          avala: "CT. DIEGO ERNESTO CORTÉS GUAJE",
          centroDeInvestigacion: "CIAEC",
        },
      ],
      marcoConceptual: "este es un marco conceptual",
      metodologia: "esta es la metodologia del proyecto",
      objetivoGeneral: "objetivo general",
      objetivosEspecificos: [
        {
          descr: "objetivo especifico",
        },
      ],
      resultadosEsperados: "estos son los resultados esperados",
      productosEsperados: [
        {
          tipoProducto:
            "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
          rubroRelacionado: "Servicios Técnicos",
          descripcion: "DESCRIPCION DE REGISTRO DE PRODUCTO",
          partFuerza: 80,
          partOtros: 20,
          subActividad: "COMER",
        },
      ],
      resultadosPrevios: "estos son los resultados previos",
      resumen: "este es un resumen del proyecto",
      ValorTotal: 0,
      firmas: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      firmas_finalizar: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      preguntasFinalizacion: [
        {
          respuesta_preg_uno: "N/A",
          respuesta_preg_dos: "N/A",
          respuesta_preg_tres: "N/A",
          respuesta_preg_cuatro: "N/A",
          respuesta_preg_cinco: "N/A",
          firma_jefeCentro: false,
        },
      ],
      planteamiento: {
        planteamiento: "plantenamiento del problema",
        enQueConsiste: "en que consiste",
        porQueSeRequiere: "porque se requiere",
        paraQueDesarrollarlo: "porque si",
        beneficiosFAC: "muichos",
        utilidad: 999,
        inversion: 5,
      },
      riesgos: [
        {
          descripcion: "descripcion del riesgo",
          consecuencia: "consecuencias del riesgo",
          accion: "accion sugerida",
        },
      ],
      finalizado: false,
      bienes_servicios: false,
      date2: "23-12-2023",
      date_fin: "2023-12-23T17:26:18.802Z",
      date: "23-9-2023",
      date_inicio: "2023-09-23T17:26:18.802Z",
      preguntasBienesyServicios: [],
      observaciones_rubros: [],
      calificaciones: [],
      __v: 0,
    };

    const proyecto3Data = {
      Convocatoria: convocatorias[2]._id, // id de la convocatoria
      UserId: usuarios[1]._id, //usuario con rol de investigador
      ProyectoBloqueado: false,
      Seguimiento: false,
      AgregarDetallesRubros: [
        {
          idRubro: "621512ab16b44b00163fe47f",
          PerfilDelInvestigador: usuarios[5]._id,
          Formacion: "Maestria",
          Experiencia: "37 a 48 meses",
          NombreDelInvestigador: "LUISA FERNANDA MOLINA CARVAJAL",
          RolDelInvestigador: "Maestria",
          HorasSemanales: "43",
          DuracionEnMeses: "3",
          tipoDeRubro: "Efectivo",
          entidad: "INSTITUCION SALUD Y VIDA",
          Descripcion: "DESCRIPCION SE NECESITA",
          Justificacion: "JUSTIFICACION SE NECESITA",
          EntidadesCostos: 37571250,
          NombreRubro: "Personal Científico",
          listaRubros: [],
        },
        {
          idRubro: "621512ab16b44b00163fe480",
          PerfilDelInvestigador: "",
          Formacion: "",
          Experiencia: "",
          NombreDelInvestigador: "",
          RolDelInvestigador: "",
          tipoDeRubro: "Especie",
          entidad: "Fuerza Aérea Colombiana",
          HorasSemanales: "0",
          DuracionEnMeses: "3",
          Descripcion: "ESTA ES UNA DESCRIPCION DE PRUEBA",
          Justificacion: "ESTA ES UNA JUSTIFICACION",
          EntidadesCostos: 27000,
          NombreRubro: "Servicios Técnicos",
          listaRubros: [],
        },
      ],
      Entidades: [
        {
          nombre: "Fuerza Aérea Colombiana",
          nit: "899999102",
          personaACargo: "General Ramsés Rueda Rueda",
          numeroDeContacto: "(601) 3159800 ext 60015-60016",
          email: "atencionusuario@fac.mil.co",
        },
        {
          nombre: "INSTITUCION SALUD Y VIDA",
          nit: "12345",
          personaACargo: "MARLON BRANDON",
          numeroDeContacto: "3220201122",
          email: "MARLON@GMAIL.COM",
        },
      ],
      EquipoInvestigaciones: [
        {
          nombres: "KELLY BERMANNURY",
          apellido: "GALLEGO LEON",
          identificacion: 52098984,
          grado: "5",
          cargo: "Investigador principal",
          dedicacion: "5",
          grupos: "grupo de poder",
        },
      ],
      bibliografias: [
        {
          bibliografia: "google.com",
        },
        {
          bibliografia: "facebook.com",
        },
      ],
      estadoArte: "este es el estado del arte",
      grupos: [
        {
          nombreGrupo: "grupo de poder",
          lider: "Sergio Domínguez",
          codigo: "123",
          categoria: "A",
          antiguedad: "2",
          entidad: "salud",
        },
      ],
      informaciones: [
        {
          pregunta: "es viable construir un tren",
          impacto: "ninguno",
        },
      ],
      iniciarProyecto: [
        {
          comandante: usuarios[3]._id, // aqui firma el comandante
          nombreProyecto: "PROYECTO C",
          telefonoGestor: "3213321222",
          dependencia: "unidad x",
          email: "MarlaTorres@gmail.com",
          gestor: "Marla Torres",
          lugar: "BOGOTA",
          duracion: 3,
          linea: "gestión del riesgo",
          modelo: "Aplicada",
          programa: "Apoyo a la Misión",
          subprograma: "Proyectos de Desarrollo Espacial",
          avala: "CT. DIEGO ERNESTO CORTÉS GUAJE",
          centroDeInvestigacion: "CIAEC",
        },
      ],
      marcoConceptual: "este es un marco conceptual",
      metodologia: "esta es la metodologia del proyecto",
      objetivoGeneral: "objetivo general",
      objetivosEspecificos: [
        {
          descr: "objetivo especifico",
        },
      ],
      resultadosEsperados: "estos son los resultados esperados",
      productosEsperados: [
        {
          tipoProducto:
            "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
          rubroRelacionado: "Servicios Técnicos",
          descripcion: "DESCRIPCION DE REGISTRO DE PRODUCTO",
          partFuerza: 80,
          partOtros: 20,
          subActividad: "COMER",
        },
      ],
      resultadosPrevios: "estos son los resultados previos",
      resumen: "este es un resumen del proyecto",
      ValorTotal: 0,
      firmas: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      firmas_finalizar: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      preguntasFinalizacion: [
        {
          respuesta_preg_uno: "N/A",
          respuesta_preg_dos: "N/A",
          respuesta_preg_tres: "N/A",
          respuesta_preg_cuatro: "N/A",
          respuesta_preg_cinco: "N/A",
          firma_jefeCentro: false,
        },
      ],
      planteamiento: {
        planteamiento: "plantenamiento del problema",
        enQueConsiste: "en que consiste",
        porQueSeRequiere: "porque se requiere",
        paraQueDesarrollarlo: "porque si",
        beneficiosFAC: "muichos",
        utilidad: 999,
        inversion: 5,
      },
      riesgos: [
        {
          descripcion: "descripcion del riesgo",
          consecuencia: "consecuencias del riesgo",
          accion: "accion sugerida",
        },
      ],
      finalizado: false,
      bienes_servicios: false,
      date2: "23-12-2023",
      date_fin: "2023-12-23T17:26:18.802Z",
      date: "23-9-2023",
      date_inicio: "2023-09-23T17:26:18.802Z",
      preguntasBienesyServicios: [],
      observaciones_rubros: [],
      calificaciones: [],
      __v: 0,
    };

    const proyecto4Data = {
      Convocatoria: convocatorias[3]._id, // id de la convocatoria
      UserId: usuarios[1]._id, //usuario con rol de investigador
      ProyectoBloqueado: false,
      Seguimiento: false,
      AgregarDetallesRubros: [
        {
          idRubro: "621512ab16b44b00163fe47f",
          PerfilDelInvestigador: usuarios[5]._id,
          Formacion: "Maestria",
          Experiencia: "37 a 48 meses",
          NombreDelInvestigador: "LUISA FERNANDA MOLINA CARVAJAL",
          RolDelInvestigador: "Maestria",
          HorasSemanales: "43",
          DuracionEnMeses: "3",
          tipoDeRubro: "Efectivo",
          entidad: "INSTITUCION SALUD Y VIDA",
          Descripcion: "DESCRIPCION SE NECESITA",
          Justificacion: "JUSTIFICACION SE NECESITA",
          EntidadesCostos: 37571250,
          NombreRubro: "Personal Científico",
          listaRubros: [],
        },
        {
          idRubro: "621512ab16b44b00163fe480",
          PerfilDelInvestigador: "",
          Formacion: "",
          Experiencia: "",
          NombreDelInvestigador: "",
          RolDelInvestigador: "",
          tipoDeRubro: "Especie",
          entidad: "Fuerza Aérea Colombiana",
          HorasSemanales: "0",
          DuracionEnMeses: "3",
          Descripcion: "ESTA ES UNA DESCRIPCION DE PRUEBA",
          Justificacion: "ESTA ES UNA JUSTIFICACION",
          EntidadesCostos: 27000,
          NombreRubro: "Servicios Técnicos",
          listaRubros: [],
        },
      ],
      Entidades: [
        {
          nombre: "Fuerza Aérea Colombiana",
          nit: "899999102",
          personaACargo: "General Ramsés Rueda Rueda",
          numeroDeContacto: "(601) 3159800 ext 60015-60016",
          email: "atencionusuario@fac.mil.co",
        },
        {
          nombre: "INSTITUCION SALUD Y VIDA",
          nit: "12345",
          personaACargo: "MARLON BRANDON",
          numeroDeContacto: "3220201122",
          email: "MARLON@GMAIL.COM",
        },
      ],
      EquipoInvestigaciones: [
        {
          nombres: "KELLY BERMANNURY",
          apellido: "GALLEGO LEON",
          identificacion: 52098984,
          grado: "5",
          cargo: "Investigador principal",
          dedicacion: "5",
          grupos: "grupo de poder",
        },
      ],
      bibliografias: [
        {
          bibliografia: "google.com",
        },
        {
          bibliografia: "facebook.com",
        },
      ],
      estadoArte: "este es el estado del arte",
      grupos: [
        {
          nombreGrupo: "grupo de poder",
          lider: "Sergio Domínguez",
          codigo: "123",
          categoria: "A",
          antiguedad: "2",
          entidad: "salud",
        },
      ],
      informaciones: [
        {
          pregunta: "es viable construir un tren",
          impacto: "ninguno",
        },
      ],
      iniciarProyecto: [
        {
          comandante: usuarios[3]._id, // aqui firma el comandante
          nombreProyecto: "PROYECTO D",
          telefonoGestor: "3213321222",
          dependencia: "unidad x",
          email: "MarlaTorres@gmail.com",
          gestor: "Marla Torres",
          lugar: "BOGOTA",
          duracion: 3,
          linea: "gestión del riesgo",
          modelo: "Aplicada",
          programa: "Apoyo a la Misión",
          subprograma: "Proyectos de Desarrollo Espacial",
          avala: "CT. DIEGO ERNESTO CORTÉS GUAJE",
          centroDeInvestigacion: "CIAEC",
        },
      ],
      marcoConceptual: "este es un marco conceptual",
      metodologia: "esta es la metodologia del proyecto",
      objetivoGeneral: "objetivo general",
      objetivosEspecificos: [
        {
          descr: "objetivo especifico",
        },
      ],
      resultadosEsperados: "estos son los resultados esperados",
      productosEsperados: [
        {
          tipoProducto:
            "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
          rubroRelacionado: "Servicios Técnicos",
          descripcion: "DESCRIPCION DE REGISTRO DE PRODUCTO",
          partFuerza: 80,
          partOtros: 20,
          subActividad: "COMER",
        },
      ],
      resultadosPrevios: "estos son los resultados previos",
      resumen: "este es un resumen del proyecto",
      ValorTotal: 0,
      firmas: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      firmas_finalizar: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      preguntasFinalizacion: [
        {
          respuesta_preg_uno: "N/A",
          respuesta_preg_dos: "N/A",
          respuesta_preg_tres: "N/A",
          respuesta_preg_cuatro: "N/A",
          respuesta_preg_cinco: "N/A",
          firma_jefeCentro: false,
        },
      ],
      planteamiento: {
        planteamiento: "plantenamiento del problema",
        enQueConsiste: "en que consiste",
        porQueSeRequiere: "porque se requiere",
        paraQueDesarrollarlo: "porque si",
        beneficiosFAC: "muichos",
        utilidad: 999,
        inversion: 5,
      },
      riesgos: [
        {
          descripcion: "descripcion del riesgo",
          consecuencia: "consecuencias del riesgo",
          accion: "accion sugerida",
        },
      ],
      finalizado: false,
      bienes_servicios: false,
      date2: "23-12-2023",
      date_fin: "2023-12-23T17:26:18.802Z",
      date: "23-9-2023",
      date_inicio: "2023-09-23T17:26:18.802Z",
      preguntasBienesyServicios: [],
      observaciones_rubros: [],
      calificaciones: [],
      __v: 0,
    };

    const proyecto5Data = {
      Convocatoria: convocatorias[4]._id, // id de la convocatoria
      UserId: usuarios[1]._id, //usuario con rol de investigador
      ProyectoBloqueado: false,
      Seguimiento: false,
      AgregarDetallesRubros: [
        {
          idRubro: "621512ab16b44b00163fe47f",
          PerfilDelInvestigador: usuarios[5]._id,
          Formacion: "Maestria",
          Experiencia: "37 a 48 meses",
          NombreDelInvestigador: "LUISA FERNANDA MOLINA CARVAJAL",
          RolDelInvestigador: "Maestria",
          HorasSemanales: "43",
          DuracionEnMeses: "3",
          tipoDeRubro: "Efectivo",
          entidad: "INSTITUCION SALUD Y VIDA",
          Descripcion: "DESCRIPCION SE NECESITA",
          Justificacion: "JUSTIFICACION SE NECESITA",
          EntidadesCostos: 37571250,
          NombreRubro: "Personal Científico",
          listaRubros: [],
        },
        {
          idRubro: "621512ab16b44b00163fe480",
          PerfilDelInvestigador: "",
          Formacion: "",
          Experiencia: "",
          NombreDelInvestigador: "",
          RolDelInvestigador: "",
          tipoDeRubro: "Especie",
          entidad: "Fuerza Aérea Colombiana",
          HorasSemanales: "0",
          DuracionEnMeses: "3",
          Descripcion: "ESTA ES UNA DESCRIPCION DE PRUEBA",
          Justificacion: "ESTA ES UNA JUSTIFICACION",
          EntidadesCostos: 27000,
          NombreRubro: "Servicios Técnicos",
          listaRubros: [],
        },
      ],
      Entidades: [
        {
          nombre: "Fuerza Aérea Colombiana",
          nit: "899999102",
          personaACargo: "General Ramsés Rueda Rueda",
          numeroDeContacto: "(601) 3159800 ext 60015-60016",
          email: "atencionusuario@fac.mil.co",
        },
        {
          nombre: "INSTITUCION SALUD Y VIDA",
          nit: "12345",
          personaACargo: "MARLON BRANDON",
          numeroDeContacto: "3220201122",
          email: "MARLON@GMAIL.COM",
        },
      ],
      EquipoInvestigaciones: [
        {
          nombres: "KELLY BERMANNURY",
          apellido: "GALLEGO LEON",
          identificacion: 52098984,
          grado: "5",
          cargo: "Investigador principal",
          dedicacion: "5",
          grupos: "grupo de poder",
        },
      ],
      bibliografias: [
        {
          bibliografia: "google.com",
        },
        {
          bibliografia: "facebook.com",
        },
      ],
      estadoArte: "este es el estado del arte",
      grupos: [
        {
          nombreGrupo: "grupo de poder",
          lider: "Sergio Domínguez",
          codigo: "123",
          categoria: "A",
          antiguedad: "2",
          entidad: "salud",
        },
      ],
      informaciones: [
        {
          pregunta: "es viable construir un tren",
          impacto: "ninguno",
        },
      ],
      iniciarProyecto: [
        {
          comandante: usuarios[3]._id, // aqui firma el comandante
          nombreProyecto: "PROYECTO E",
          telefonoGestor: "3213321222",
          dependencia: "unidad x",
          email: "MarlaTorres@gmail.com",
          gestor: "Marla Torres",
          lugar: "BOGOTA",
          duracion: 3,
          linea: "gestión del riesgo",
          modelo: "Aplicada",
          programa: "Apoyo a la Misión",
          subprograma: "Proyectos de Desarrollo Espacial",
          avala: "CT. DIEGO ERNESTO CORTÉS GUAJE",
          centroDeInvestigacion: "CIAEC",
        },
      ],
      marcoConceptual: "este es un marco conceptual",
      metodologia: "esta es la metodologia del proyecto",
      objetivoGeneral: "objetivo general",
      objetivosEspecificos: [
        {
          descr: "objetivo especifico",
        },
      ],
      resultadosEsperados: "estos son los resultados esperados",
      productosEsperados: [
        {
          tipoProducto:
            "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
          rubroRelacionado: "Servicios Técnicos",
          descripcion: "DESCRIPCION DE REGISTRO DE PRODUCTO",
          partFuerza: 80,
          partOtros: 20,
          subActividad: "COMER",
        },
      ],
      resultadosPrevios: "estos son los resultados previos",
      resumen: "este es un resumen del proyecto",
      ValorTotal: 0,
      firmas: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      firmas_finalizar: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      preguntasFinalizacion: [
        {
          respuesta_preg_uno: "N/A",
          respuesta_preg_dos: "N/A",
          respuesta_preg_tres: "N/A",
          respuesta_preg_cuatro: "N/A",
          respuesta_preg_cinco: "N/A",
          firma_jefeCentro: false,
        },
      ],
      planteamiento: {
        planteamiento: "plantenamiento del problema",
        enQueConsiste: "en que consiste",
        porQueSeRequiere: "porque se requiere",
        paraQueDesarrollarlo: "porque si",
        beneficiosFAC: "muichos",
        utilidad: 999,
        inversion: 5,
      },
      riesgos: [
        {
          descripcion: "descripcion del riesgo",
          consecuencia: "consecuencias del riesgo",
          accion: "accion sugerida",
        },
      ],
      finalizado: false,
      bienes_servicios: false,
      date2: "23-12-2023",
      date_fin: "2023-12-23T17:26:18.802Z",
      date: "23-9-2023",
      date_inicio: "2023-09-23T17:26:18.802Z",
      preguntasBienesyServicios: [],
      observaciones_rubros: [],
      calificaciones: [],
      __v: 0,
    };

    const proyecto6Data = {
      Convocatoria: convocatorias[5]._id, // id de la convocatoria
      UserId: usuarios[1]._id, //usuario con rol de investigador
      ProyectoBloqueado: false,
      Seguimiento: false,
      AgregarDetallesRubros: [
        {
          idRubro: "621512ab16b44b00163fe47f",
          PerfilDelInvestigador: usuarios[5]._id,
          Formacion: "Maestria",
          Experiencia: "37 a 48 meses",
          NombreDelInvestigador: "LUISA FERNANDA MOLINA CARVAJAL",
          RolDelInvestigador: "Maestria",
          HorasSemanales: "43",
          DuracionEnMeses: "3",
          tipoDeRubro: "Efectivo",
          entidad: "INSTITUCION SALUD Y VIDA",
          Descripcion: "DESCRIPCION SE NECESITA",
          Justificacion: "JUSTIFICACION SE NECESITA",
          EntidadesCostos: 37571250,
          NombreRubro: "Personal Científico",
          listaRubros: [],
        },
        {
          idRubro: "621512ab16b44b00163fe480",
          PerfilDelInvestigador: "",
          Formacion: "",
          Experiencia: "",
          NombreDelInvestigador: "",
          RolDelInvestigador: "",
          tipoDeRubro: "Especie",
          entidad: "Fuerza Aérea Colombiana",
          HorasSemanales: "0",
          DuracionEnMeses: "3",
          Descripcion: "ESTA ES UNA DESCRIPCION DE PRUEBA",
          Justificacion: "ESTA ES UNA JUSTIFICACION",
          EntidadesCostos: 27000,
          NombreRubro: "Servicios Técnicos",
          listaRubros: [],
        },
      ],
      Entidades: [
        {
          nombre: "Fuerza Aérea Colombiana",
          nit: "899999102",
          personaACargo: "General Ramsés Rueda Rueda",
          numeroDeContacto: "(601) 3159800 ext 60015-60016",
          email: "atencionusuario@fac.mil.co",
        },
        {
          nombre: "INSTITUCION SALUD Y VIDA",
          nit: "12345",
          personaACargo: "MARLON BRANDON",
          numeroDeContacto: "3220201122",
          email: "MARLON@GMAIL.COM",
        },
      ],
      EquipoInvestigaciones: [
        {
          nombres: "KELLY BERMANNURY",
          apellido: "GALLEGO LEON",
          identificacion: 52098984,
          grado: "5",
          cargo: "Investigador principal",
          dedicacion: "5",
          grupos: "grupo de poder",
        },
      ],
      bibliografias: [
        {
          bibliografia: "google.com",
        },
        {
          bibliografia: "facebook.com",
        },
      ],
      estadoArte: "este es el estado del arte",
      grupos: [
        {
          nombreGrupo: "grupo de poder",
          lider: "Sergio Domínguez",
          codigo: "123",
          categoria: "A",
          antiguedad: "2",
          entidad: "salud",
        },
      ],
      informaciones: [
        {
          pregunta: "es viable construir un tren",
          impacto: "ninguno",
        },
      ],
      iniciarProyecto: [
        {
          comandante: usuarios[3]._id, // aqui firma el comandante
          nombreProyecto: "PROYECTO F",
          telefonoGestor: "3213321222",
          dependencia: "unidad x",
          email: "MarlaTorres@gmail.com",
          gestor: "Marla Torres",
          lugar: "BOGOTA",
          duracion: 3,
          linea: "gestión del riesgo",
          modelo: "Aplicada",
          programa: "Apoyo a la Misión",
          subprograma: "Proyectos de Desarrollo Espacial",
          avala: "CT. DIEGO ERNESTO CORTÉS GUAJE",
          centroDeInvestigacion: "CIAEC",
        },
      ],
      marcoConceptual: "este es un marco conceptual",
      metodologia: "esta es la metodologia del proyecto",
      objetivoGeneral: "objetivo general",
      objetivosEspecificos: [
        {
          descr: "objetivo especifico",
        },
      ],
      resultadosEsperados: "estos son los resultados esperados",
      productosEsperados: [
        {
          tipoProducto:
            "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
          rubroRelacionado: "Servicios Técnicos",
          descripcion: "DESCRIPCION DE REGISTRO DE PRODUCTO",
          partFuerza: 80,
          partOtros: 20,
          subActividad: "COMER",
        },
      ],
      resultadosPrevios: "estos son los resultados previos",
      resumen: "este es un resumen del proyecto",
      ValorTotal: 0,
      firmas: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      firmas_finalizar: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      preguntasFinalizacion: [
        {
          respuesta_preg_uno: "N/A",
          respuesta_preg_dos: "N/A",
          respuesta_preg_tres: "N/A",
          respuesta_preg_cuatro: "N/A",
          respuesta_preg_cinco: "N/A",
          firma_jefeCentro: false,
        },
      ],
      planteamiento: {
        planteamiento: "plantenamiento del problema",
        enQueConsiste: "en que consiste",
        porQueSeRequiere: "porque se requiere",
        paraQueDesarrollarlo: "porque si",
        beneficiosFAC: "muichos",
        utilidad: 999,
        inversion: 5,
      },
      riesgos: [
        {
          descripcion: "descripcion del riesgo",
          consecuencia: "consecuencias del riesgo",
          accion: "accion sugerida",
        },
      ],
      finalizado: false,
      bienes_servicios: false,
      date2: "23-12-2023",
      date_fin: "2023-12-23T17:26:18.802Z",
      date: "23-9-2023",
      date_inicio: "2023-09-23T17:26:18.802Z",
      preguntasBienesyServicios: [],
      observaciones_rubros: [],
      calificaciones: [],
      __v: 0,
    };

    const proyecto7Data = {
      Convocatoria: convocatorias[6]._id, // id de la convocatoria
      UserId: usuarios[1]._id, //usuario con rol de investigador
      ProyectoBloqueado: false,
      Seguimiento: false,
      AgregarDetallesRubros: [
        {
          idRubro: "621512ab16b44b00163fe47f",
          PerfilDelInvestigador: usuarios[5]._id,
          Formacion: "Maestria",
          Experiencia: "37 a 48 meses",
          NombreDelInvestigador: "LUISA FERNANDA MOLINA CARVAJAL",
          RolDelInvestigador: "Maestria",
          HorasSemanales: "43",
          DuracionEnMeses: "3",
          tipoDeRubro: "Efectivo",
          entidad: "INSTITUCION SALUD Y VIDA",
          Descripcion: "DESCRIPCION SE NECESITA",
          Justificacion: "JUSTIFICACION SE NECESITA",
          EntidadesCostos: 37571250,
          NombreRubro: "Personal Científico",
          listaRubros: [],
        },
        {
          idRubro: "621512ab16b44b00163fe480",
          PerfilDelInvestigador: "",
          Formacion: "",
          Experiencia: "",
          NombreDelInvestigador: "",
          RolDelInvestigador: "",
          tipoDeRubro: "Especie",
          entidad: "Fuerza Aérea Colombiana",
          HorasSemanales: "0",
          DuracionEnMeses: "3",
          Descripcion: "ESTA ES UNA DESCRIPCION DE PRUEBA",
          Justificacion: "ESTA ES UNA JUSTIFICACION",
          EntidadesCostos: 27000,
          NombreRubro: "Servicios Técnicos",
          listaRubros: [],
        },
      ],
      Entidades: [
        {
          nombre: "Fuerza Aérea Colombiana",
          nit: "899999102",
          personaACargo: "General Ramsés Rueda Rueda",
          numeroDeContacto: "(601) 3159800 ext 60015-60016",
          email: "atencionusuario@fac.mil.co",
        },
        {
          nombre: "INSTITUCION SALUD Y VIDA",
          nit: "12345",
          personaACargo: "MARLON BRANDON",
          numeroDeContacto: "3220201122",
          email: "MARLON@GMAIL.COM",
        },
      ],
      EquipoInvestigaciones: [
        {
          nombres: "KELLY BERMANNURY",
          apellido: "GALLEGO LEON",
          identificacion: 52098984,
          grado: "5",
          cargo: "Investigador principal",
          dedicacion: "5",
          grupos: "grupo de poder",
        },
      ],
      bibliografias: [
        {
          bibliografia: "google.com",
        },
        {
          bibliografia: "facebook.com",
        },
      ],
      estadoArte: "este es el estado del arte",
      grupos: [
        {
          nombreGrupo: "grupo de poder",
          lider: "Sergio Domínguez",
          codigo: "123",
          categoria: "A",
          antiguedad: "2",
          entidad: "salud",
        },
      ],
      informaciones: [
        {
          pregunta: "es viable construir un tren",
          impacto: "ninguno",
        },
      ],
      iniciarProyecto: [
        {
          comandante: usuarios[3]._id, // aqui firma el comandante
          nombreProyecto: "PROYECTO G",
          telefonoGestor: "3213321222",
          dependencia: "unidad x",
          email: "MarlaTorres@gmail.com",
          gestor: "Marla Torres",
          lugar: "BOGOTA",
          duracion: 3,
          linea: "gestión del riesgo",
          modelo: "Aplicada",
          programa: "Apoyo a la Misión",
          subprograma: "Proyectos de Desarrollo Espacial",
          avala: "CT. DIEGO ERNESTO CORTÉS GUAJE",
          centroDeInvestigacion: "CIAEC",
        },
      ],
      marcoConceptual: "este es un marco conceptual",
      metodologia: "esta es la metodologia del proyecto",
      objetivoGeneral: "objetivo general",
      objetivosEspecificos: [
        {
          descr: "objetivo especifico",
        },
      ],
      resultadosEsperados: "estos son los resultados esperados",
      productosEsperados: [
        {
          tipoProducto:
            "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
          rubroRelacionado: "Servicios Técnicos",
          descripcion: "DESCRIPCION DE REGISTRO DE PRODUCTO",
          partFuerza: 80,
          partOtros: 20,
          subActividad: "COMER",
        },
      ],
      resultadosPrevios: "estos son los resultados previos",
      resumen: "este es un resumen del proyecto",
      ValorTotal: 0,
      firmas: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      firmas_finalizar: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      preguntasFinalizacion: [
        {
          respuesta_preg_uno: "N/A",
          respuesta_preg_dos: "N/A",
          respuesta_preg_tres: "N/A",
          respuesta_preg_cuatro: "N/A",
          respuesta_preg_cinco: "N/A",
          firma_jefeCentro: false,
        },
      ],
      planteamiento: {
        planteamiento: "plantenamiento del problema",
        enQueConsiste: "en que consiste",
        porQueSeRequiere: "porque se requiere",
        paraQueDesarrollarlo: "porque si",
        beneficiosFAC: "muichos",
        utilidad: 999,
        inversion: 5,
      },
      riesgos: [
        {
          descripcion: "descripcion del riesgo",
          consecuencia: "consecuencias del riesgo",
          accion: "accion sugerida",
        },
      ],
      finalizado: false,
      bienes_servicios: false,
      date2: "23-12-2023",
      date_fin: "2023-12-23T17:26:18.802Z",
      date: "23-9-2023",
      date_inicio: "2023-09-23T17:26:18.802Z",
      preguntasBienesyServicios: [],
      observaciones_rubros: [],
      calificaciones: [],
      __v: 0,
    };

    const proyecto8Data = {
      Convocatoria: convocatorias[7]._id, // id de la convocatoria
      UserId: usuarios[1]._id, //usuario con rol de investigador
      ProyectoBloqueado: false,
      Seguimiento: false,
      AgregarDetallesRubros: [
        {
          idRubro: "621512ab16b44b00163fe47f",
          PerfilDelInvestigador: usuarios[5]._id,
          Formacion: "Maestria",
          Experiencia: "37 a 48 meses",
          NombreDelInvestigador: "LUISA FERNANDA MOLINA CARVAJAL",
          RolDelInvestigador: "Maestria",
          HorasSemanales: "43",
          DuracionEnMeses: "3",
          tipoDeRubro: "Efectivo",
          entidad: "INSTITUCION SALUD Y VIDA",
          Descripcion: "DESCRIPCION SE NECESITA",
          Justificacion: "JUSTIFICACION SE NECESITA",
          EntidadesCostos: 37571250,
          NombreRubro: "Personal Científico",
          listaRubros: [],
        },
        {
          idRubro: "621512ab16b44b00163fe480",
          PerfilDelInvestigador: "",
          Formacion: "",
          Experiencia: "",
          NombreDelInvestigador: "",
          RolDelInvestigador: "",
          tipoDeRubro: "Especie",
          entidad: "Fuerza Aérea Colombiana",
          HorasSemanales: "0",
          DuracionEnMeses: "3",
          Descripcion: "ESTA ES UNA DESCRIPCION DE PRUEBA",
          Justificacion: "ESTA ES UNA JUSTIFICACION",
          EntidadesCostos: 27000,
          NombreRubro: "Servicios Técnicos",
          listaRubros: [],
        },
      ],
      Entidades: [
        {
          nombre: "Fuerza Aérea Colombiana",
          nit: "899999102",
          personaACargo: "General Ramsés Rueda Rueda",
          numeroDeContacto: "(601) 3159800 ext 60015-60016",
          email: "atencionusuario@fac.mil.co",
        },
        {
          nombre: "INSTITUCION SALUD Y VIDA",
          nit: "12345",
          personaACargo: "MARLON BRANDON",
          numeroDeContacto: "3220201122",
          email: "MARLON@GMAIL.COM",
        },
      ],
      EquipoInvestigaciones: [
        {
          nombres: "KELLY BERMANNURY",
          apellido: "GALLEGO LEON",
          identificacion: 52098984,
          grado: "5",
          cargo: "Investigador principal",
          dedicacion: "5",
          grupos: "grupo de poder",
        },
      ],
      bibliografias: [
        {
          bibliografia: "google.com",
        },
        {
          bibliografia: "facebook.com",
        },
      ],
      estadoArte: "este es el estado del arte",
      grupos: [
        {
          nombreGrupo: "grupo de poder",
          lider: "Sergio Domínguez",
          codigo: "123",
          categoria: "A",
          antiguedad: "2",
          entidad: "salud",
        },
      ],
      informaciones: [
        {
          pregunta: "es viable construir un tren",
          impacto: "ninguno",
        },
      ],
      iniciarProyecto: [
        {
          comandante: usuarios[3]._id, // aqui firma el comandante
          nombreProyecto: "PROYECTO H",
          telefonoGestor: "3213321222",
          dependencia: "unidad x",
          email: "MarlaTorres@gmail.com",
          gestor: "Marla Torres",
          lugar: "BOGOTA",
          duracion: 3,
          linea: "gestión del riesgo",
          modelo: "Aplicada",
          programa: "Apoyo a la Misión",
          subprograma: "Proyectos de Desarrollo Espacial",
          avala: "CT. DIEGO ERNESTO CORTÉS GUAJE",
          centroDeInvestigacion: "CIAEC",
        },
      ],
      marcoConceptual: "este es un marco conceptual",
      metodologia: "esta es la metodologia del proyecto",
      objetivoGeneral: "objetivo general",
      objetivosEspecificos: [
        {
          descr: "objetivo especifico",
        },
      ],
      resultadosEsperados: "estos son los resultados esperados",
      productosEsperados: [
        {
          tipoProducto:
            "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
          rubroRelacionado: "Servicios Técnicos",
          descripcion: "DESCRIPCION DE REGISTRO DE PRODUCTO",
          partFuerza: 80,
          partOtros: 20,
          subActividad: "COMER",
        },
      ],
      resultadosPrevios: "estos son los resultados previos",
      resumen: "este es un resumen del proyecto",
      ValorTotal: 0,
      firmas: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      firmas_finalizar: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      preguntasFinalizacion: [
        {
          respuesta_preg_uno: "N/A",
          respuesta_preg_dos: "N/A",
          respuesta_preg_tres: "N/A",
          respuesta_preg_cuatro: "N/A",
          respuesta_preg_cinco: "N/A",
          firma_jefeCentro: false,
        },
      ],
      planteamiento: {
        planteamiento: "plantenamiento del problema",
        enQueConsiste: "en que consiste",
        porQueSeRequiere: "porque se requiere",
        paraQueDesarrollarlo: "porque si",
        beneficiosFAC: "muichos",
        utilidad: 999,
        inversion: 5,
      },
      riesgos: [
        {
          descripcion: "descripcion del riesgo",
          consecuencia: "consecuencias del riesgo",
          accion: "accion sugerida",
        },
      ],
      finalizado: false,
      bienes_servicios: false,
      date2: "23-12-2023",
      date_fin: "2023-12-23T17:26:18.802Z",
      date: "23-9-2023",
      date_inicio: "2023-09-23T17:26:18.802Z",
      preguntasBienesyServicios: [],
      observaciones_rubros: [],
      calificaciones: [],
      __v: 0,
    };

    const proyecto9Data = {
      Convocatoria: convocatorias[8]._id, // id de la convocatoria
      UserId: usuarios[1]._id, //usuario con rol de investigador
      ProyectoBloqueado: false,
      Seguimiento: false,
      AgregarDetallesRubros: [
        {
          idRubro: "621512ab16b44b00163fe47f",
          PerfilDelInvestigador: usuarios[5]._id,
          Formacion: "Maestria",
          Experiencia: "37 a 48 meses",
          NombreDelInvestigador: "LUISA FERNANDA MOLINA CARVAJAL",
          RolDelInvestigador: "Maestria",
          HorasSemanales: "43",
          DuracionEnMeses: "3",
          tipoDeRubro: "Efectivo",
          entidad: "INSTITUCION SALUD Y VIDA",
          Descripcion: "DESCRIPCION SE NECESITA",
          Justificacion: "JUSTIFICACION SE NECESITA",
          EntidadesCostos: 37571250,
          NombreRubro: "Personal Científico",
          listaRubros: [],
        },
        {
          idRubro: "621512ab16b44b00163fe480",
          PerfilDelInvestigador: "",
          Formacion: "",
          Experiencia: "",
          NombreDelInvestigador: "",
          RolDelInvestigador: "",
          tipoDeRubro: "Especie",
          entidad: "Fuerza Aérea Colombiana",
          HorasSemanales: "0",
          DuracionEnMeses: "3",
          Descripcion: "ESTA ES UNA DESCRIPCION DE PRUEBA",
          Justificacion: "ESTA ES UNA JUSTIFICACION",
          EntidadesCostos: 27000,
          NombreRubro: "Servicios Técnicos",
          listaRubros: [],
        },
      ],
      Entidades: [
        {
          nombre: "Fuerza Aérea Colombiana",
          nit: "899999102",
          personaACargo: "General Ramsés Rueda Rueda",
          numeroDeContacto: "(601) 3159800 ext 60015-60016",
          email: "atencionusuario@fac.mil.co",
        },
        {
          nombre: "INSTITUCION SALUD Y VIDA",
          nit: "12345",
          personaACargo: "MARLON BRANDON",
          numeroDeContacto: "3220201122",
          email: "MARLON@GMAIL.COM",
        },
      ],
      EquipoInvestigaciones: [
        {
          nombres: "KELLY BERMANNURY",
          apellido: "GALLEGO LEON",
          identificacion: 52098984,
          grado: "5",
          cargo: "Investigador principal",
          dedicacion: "5",
          grupos: "grupo de poder",
        },
      ],
      bibliografias: [
        {
          bibliografia: "google.com",
        },
        {
          bibliografia: "facebook.com",
        },
      ],
      estadoArte: "este es el estado del arte",
      grupos: [
        {
          nombreGrupo: "grupo de poder",
          lider: "Sergio Domínguez",
          codigo: "123",
          categoria: "A",
          antiguedad: "2",
          entidad: "salud",
        },
      ],
      informaciones: [
        {
          pregunta: "es viable construir un tren",
          impacto: "ninguno",
        },
      ],
      iniciarProyecto: [
        {
          comandante: usuarios[3]._id, // aqui firma el comandante
          nombreProyecto: "PROYECTO i",
          telefonoGestor: "3213321222",
          dependencia: "unidad x",
          email: "MarlaTorres@gmail.com",
          gestor: "Marla Torres",
          lugar: "BOGOTA",
          duracion: 3,
          linea: "gestión del riesgo",
          modelo: "Aplicada",
          programa: "Apoyo a la Misión",
          subprograma: "Proyectos de Desarrollo Espacial",
          avala: "CT. DIEGO ERNESTO CORTÉS GUAJE",
          centroDeInvestigacion: "CIAEC",
        },
      ],
      marcoConceptual: "este es un marco conceptual",
      metodologia: "esta es la metodologia del proyecto",
      objetivoGeneral: "objetivo general",
      objetivosEspecificos: [
        {
          descr: "objetivo especifico",
        },
      ],
      resultadosEsperados: "estos son los resultados esperados",
      productosEsperados: [
        {
          tipoProducto:
            "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
          rubroRelacionado: "Servicios Técnicos",
          descripcion: "DESCRIPCION DE REGISTRO DE PRODUCTO",
          partFuerza: 80,
          partOtros: 20,
          subActividad: "COMER",
        },
      ],
      resultadosPrevios: "estos son los resultados previos",
      resumen: "este es un resumen del proyecto",
      ValorTotal: 0,
      firmas: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      firmas_finalizar: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      preguntasFinalizacion: [
        {
          respuesta_preg_uno: "N/A",
          respuesta_preg_dos: "N/A",
          respuesta_preg_tres: "N/A",
          respuesta_preg_cuatro: "N/A",
          respuesta_preg_cinco: "N/A",
          firma_jefeCentro: false,
        },
      ],
      planteamiento: {
        planteamiento: "plantenamiento del problema",
        enQueConsiste: "en que consiste",
        porQueSeRequiere: "porque se requiere",
        paraQueDesarrollarlo: "porque si",
        beneficiosFAC: "muichos",
        utilidad: 999,
        inversion: 5,
      },
      riesgos: [
        {
          descripcion: "descripcion del riesgo",
          consecuencia: "consecuencias del riesgo",
          accion: "accion sugerida",
        },
      ],
      finalizado: false,
      bienes_servicios: false,
      date2: "23-12-2023",
      date_fin: "2023-12-23T17:26:18.802Z",
      date: "23-9-2023",
      date_inicio: "2023-09-23T17:26:18.802Z",
      preguntasBienesyServicios: [],
      observaciones_rubros: [],
      calificaciones: [],
      __v: 0,
    };

    const proyecto10Data = {
      Convocatoria: convocatorias[9]._id, // id de la convocatoria
      UserId: usuarios[1]._id, //usuario con rol de investigador
      ProyectoBloqueado: false,
      Seguimiento: false,
      AgregarDetallesRubros: [
        {
          idRubro: "621512ab16b44b00163fe47f",
          PerfilDelInvestigador: usuarios[5]._id,
          Formacion: "Maestria",
          Experiencia: "37 a 48 meses",
          NombreDelInvestigador: "LUISA FERNANDA MOLINA CARVAJAL",
          RolDelInvestigador: "Maestria",
          HorasSemanales: "43",
          DuracionEnMeses: "3",
          tipoDeRubro: "Efectivo",
          entidad: "INSTITUCION SALUD Y VIDA",
          Descripcion: "DESCRIPCION SE NECESITA",
          Justificacion: "JUSTIFICACION SE NECESITA",
          EntidadesCostos: 37571250,
          NombreRubro: "Personal Científico",
          listaRubros: [],
        },
        {
          idRubro: "621512ab16b44b00163fe480",
          PerfilDelInvestigador: "",
          Formacion: "",
          Experiencia: "",
          NombreDelInvestigador: "",
          RolDelInvestigador: "",
          tipoDeRubro: "Especie",
          entidad: "Fuerza Aérea Colombiana",
          HorasSemanales: "0",
          DuracionEnMeses: "3",
          Descripcion: "ESTA ES UNA DESCRIPCION DE PRUEBA",
          Justificacion: "ESTA ES UNA JUSTIFICACION",
          EntidadesCostos: 27000,
          NombreRubro: "Servicios Técnicos",
          listaRubros: [],
        },
      ],
      Entidades: [
        {
          nombre: "Fuerza Aérea Colombiana",
          nit: "899999102",
          personaACargo: "General Ramsés Rueda Rueda",
          numeroDeContacto: "(601) 3159800 ext 60015-60016",
          email: "atencionusuario@fac.mil.co",
        },
        {
          nombre: "INSTITUCION SALUD Y VIDA",
          nit: "12345",
          personaACargo: "MARLON BRANDON",
          numeroDeContacto: "3220201122",
          email: "MARLON@GMAIL.COM",
        },
      ],
      EquipoInvestigaciones: [
        {
          nombres: "KELLY BERMANNURY",
          apellido: "GALLEGO LEON",
          identificacion: 52098984,
          grado: "5",
          cargo: "Investigador principal",
          dedicacion: "5",
          grupos: "grupo de poder",
        },
      ],
      bibliografias: [
        {
          bibliografia: "google.com",
        },
        {
          bibliografia: "facebook.com",
        },
      ],
      estadoArte: "este es el estado del arte",
      grupos: [
        {
          nombreGrupo: "grupo de poder",
          lider: "Sergio Domínguez",
          codigo: "123",
          categoria: "A",
          antiguedad: "2",
          entidad: "salud",
        },
      ],
      informaciones: [
        {
          pregunta: "es viable construir un tren",
          impacto: "ninguno",
        },
      ],
      iniciarProyecto: [
        {
          comandante: usuarios[3]._id, // aqui firma el comandante
          nombreProyecto: "PROYECTO J",
          telefonoGestor: "3213321222",
          dependencia: "unidad x",
          email: "MarlaTorres@gmail.com",
          gestor: "Marla Torres",
          lugar: "BOGOTA",
          duracion: 3,
          linea: "gestión del riesgo",
          modelo: "Aplicada",
          programa: "Apoyo a la Misión",
          subprograma: "Proyectos de Desarrollo Espacial",
          avala: "CT. DIEGO ERNESTO CORTÉS GUAJE",
          centroDeInvestigacion: "CIAEC",
        },
      ],
      marcoConceptual: "este es un marco conceptual",
      metodologia: "esta es la metodologia del proyecto",
      objetivoGeneral: "objetivo general",
      objetivosEspecificos: [
        {
          descr: "objetivo especifico",
        },
      ],
      resultadosEsperados: "estos son los resultados esperados",
      productosEsperados: [
        {
          tipoProducto:
            "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
          rubroRelacionado: "Servicios Técnicos",
          descripcion: "DESCRIPCION DE REGISTRO DE PRODUCTO",
          partFuerza: 80,
          partOtros: 20,
          subActividad: "COMER",
        },
      ],
      resultadosPrevios: "estos son los resultados previos",
      resumen: "este es un resumen del proyecto",
      ValorTotal: 0,
      firmas: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      firmas_finalizar: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      preguntasFinalizacion: [
        {
          respuesta_preg_uno: "N/A",
          respuesta_preg_dos: "N/A",
          respuesta_preg_tres: "N/A",
          respuesta_preg_cuatro: "N/A",
          respuesta_preg_cinco: "N/A",
          firma_jefeCentro: false,
        },
      ],
      planteamiento: {
        planteamiento: "plantenamiento del problema",
        enQueConsiste: "en que consiste",
        porQueSeRequiere: "porque se requiere",
        paraQueDesarrollarlo: "porque si",
        beneficiosFAC: "muichos",
        utilidad: 999,
        inversion: 5,
      },
      riesgos: [
        {
          descripcion: "descripcion del riesgo",
          consecuencia: "consecuencias del riesgo",
          accion: "accion sugerida",
        },
      ],
      finalizado: false,
      bienes_servicios: false,
      date2: "23-12-2023",
      date_fin: "2023-12-23T17:26:18.802Z",
      date: "23-9-2023",
      date_inicio: "2023-09-23T17:26:18.802Z",
      preguntasBienesyServicios: [],
      observaciones_rubros: [],
      calificaciones: [],
      __v: 0,
    };

    const proyecto11Data = {
      Convocatoria: convocatorias[10]._id, // id de la convocatoria
      UserId: usuarios[1]._id, //usuario con rol de investigador
      ProyectoBloqueado: false,
      Seguimiento: false,
      AgregarDetallesRubros: [
        {
          idRubro: "621512ab16b44b00163fe47f",
          PerfilDelInvestigador: usuarios[5]._id,
          Formacion: "Maestria",
          Experiencia: "37 a 48 meses",
          NombreDelInvestigador: "LUISA FERNANDA MOLINA CARVAJAL",
          RolDelInvestigador: "Maestria",
          HorasSemanales: "43",
          DuracionEnMeses: "3",
          tipoDeRubro: "Efectivo",
          entidad: "INSTITUCION SALUD Y VIDA",
          Descripcion: "DESCRIPCION SE NECESITA",
          Justificacion: "JUSTIFICACION SE NECESITA",
          EntidadesCostos: 37571250,
          NombreRubro: "Personal Científico",
          listaRubros: [],
        },
        {
          idRubro: "621512ab16b44b00163fe480",
          PerfilDelInvestigador: "",
          Formacion: "",
          Experiencia: "",
          NombreDelInvestigador: "",
          RolDelInvestigador: "",
          tipoDeRubro: "Especie",
          entidad: "Fuerza Aérea Colombiana",
          HorasSemanales: "0",
          DuracionEnMeses: "3",
          Descripcion: "ESTA ES UNA DESCRIPCION DE PRUEBA",
          Justificacion: "ESTA ES UNA JUSTIFICACION",
          EntidadesCostos: 27000,
          NombreRubro: "Servicios Técnicos",
          listaRubros: [],
        },
      ],
      Entidades: [
        {
          nombre: "Fuerza Aérea Colombiana",
          nit: "899999102",
          personaACargo: "General Ramsés Rueda Rueda",
          numeroDeContacto: "(601) 3159800 ext 60015-60016",
          email: "atencionusuario@fac.mil.co",
        },
        {
          nombre: "INSTITUCION SALUD Y VIDA",
          nit: "12345",
          personaACargo: "MARLON BRANDON",
          numeroDeContacto: "3220201122",
          email: "MARLON@GMAIL.COM",
        },
      ],
      EquipoInvestigaciones: [
        {
          nombres: "KELLY BERMANNURY",
          apellido: "GALLEGO LEON",
          identificacion: 52098984,
          grado: "5",
          cargo: "Investigador principal",
          dedicacion: "5",
          grupos: "grupo de poder",
        },
      ],
      bibliografias: [
        {
          bibliografia: "google.com",
        },
        {
          bibliografia: "facebook.com",
        },
      ],
      estadoArte: "este es el estado del arte",
      grupos: [
        {
          nombreGrupo: "grupo de poder",
          lider: "Sergio Domínguez",
          codigo: "123",
          categoria: "A",
          antiguedad: "2",
          entidad: "salud",
        },
      ],
      informaciones: [
        {
          pregunta: "es viable construir un tren",
          impacto: "ninguno",
        },
      ],
      iniciarProyecto: [
        {
          comandante: usuarios[3]._id, // aqui firma el comandante
          nombreProyecto: "PROYECTO K",
          telefonoGestor: "3213321222",
          dependencia: "unidad x",
          email: "MarlaTorres@gmail.com",
          gestor: "Marla Torres",
          lugar: "BOGOTA",
          duracion: 3,
          linea: "gestión del riesgo",
          modelo: "Aplicada",
          programa: "Apoyo a la Misión",
          subprograma: "Proyectos de Desarrollo Espacial",
          avala: "CT. DIEGO ERNESTO CORTÉS GUAJE",
          centroDeInvestigacion: "CIAEC",
        },
      ],
      marcoConceptual: "este es un marco conceptual",
      metodologia: "esta es la metodologia del proyecto",
      objetivoGeneral: "objetivo general",
      objetivosEspecificos: [
        {
          descr: "objetivo especifico",
        },
      ],
      resultadosEsperados: "estos son los resultados esperados",
      productosEsperados: [
        {
          tipoProducto:
            "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
          rubroRelacionado: "Servicios Técnicos",
          descripcion: "DESCRIPCION DE REGISTRO DE PRODUCTO",
          partFuerza: 80,
          partOtros: 20,
          subActividad: "COMER",
        },
      ],
      resultadosPrevios: "estos son los resultados previos",
      resumen: "este es un resumen del proyecto",
      ValorTotal: 0,
      firmas: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      firmas_finalizar: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      preguntasFinalizacion: [
        {
          respuesta_preg_uno: "N/A",
          respuesta_preg_dos: "N/A",
          respuesta_preg_tres: "N/A",
          respuesta_preg_cuatro: "N/A",
          respuesta_preg_cinco: "N/A",
          firma_jefeCentro: false,
        },
      ],
      planteamiento: {
        planteamiento: "plantenamiento del problema",
        enQueConsiste: "en que consiste",
        porQueSeRequiere: "porque se requiere",
        paraQueDesarrollarlo: "porque si",
        beneficiosFAC: "muichos",
        utilidad: 999,
        inversion: 5,
      },
      riesgos: [
        {
          descripcion: "descripcion del riesgo",
          consecuencia: "consecuencias del riesgo",
          accion: "accion sugerida",
        },
      ],
      finalizado: false,
      bienes_servicios: false,
      date2: "23-12-2023",
      date_fin: "2023-12-23T17:26:18.802Z",
      date: "23-9-2023",
      date_inicio: "2023-09-23T17:26:18.802Z",
      preguntasBienesyServicios: [],
      observaciones_rubros: [],
      calificaciones: [],
      __v: 0,
    };

    const proyecto12Data = {
      Convocatoria: convocatorias[11]._id, // id de la convocatoria
      UserId: usuarios[1]._id, //usuario con rol de investigador
      ProyectoBloqueado: false,
      Seguimiento: false,
      AgregarDetallesRubros: [
        {
          idRubro: "621512ab16b44b00163fe47f",
          PerfilDelInvestigador: usuarios[5]._id,
          Formacion: "Maestria",
          Experiencia: "37 a 48 meses",
          NombreDelInvestigador: "LUISA FERNANDA MOLINA CARVAJAL",
          RolDelInvestigador: "Maestria",
          HorasSemanales: "43",
          DuracionEnMeses: "3",
          tipoDeRubro: "Efectivo",
          entidad: "INSTITUCION SALUD Y VIDA",
          Descripcion: "DESCRIPCION SE NECESITA",
          Justificacion: "JUSTIFICACION SE NECESITA",
          EntidadesCostos: 37571250,
          NombreRubro: "Personal Científico",
          listaRubros: [],
        },
        {
          idRubro: "621512ab16b44b00163fe480",
          PerfilDelInvestigador: "",
          Formacion: "",
          Experiencia: "",
          NombreDelInvestigador: "",
          RolDelInvestigador: "",
          tipoDeRubro: "Especie",
          entidad: "Fuerza Aérea Colombiana",
          HorasSemanales: "0",
          DuracionEnMeses: "3",
          Descripcion: "ESTA ES UNA DESCRIPCION DE PRUEBA",
          Justificacion: "ESTA ES UNA JUSTIFICACION",
          EntidadesCostos: 27000,
          NombreRubro: "Servicios Técnicos",
          listaRubros: [],
        },
      ],
      Entidades: [
        {
          nombre: "Fuerza Aérea Colombiana",
          nit: "899999102",
          personaACargo: "General Ramsés Rueda Rueda",
          numeroDeContacto: "(601) 3159800 ext 60015-60016",
          email: "atencionusuario@fac.mil.co",
        },
        {
          nombre: "INSTITUCION SALUD Y VIDA",
          nit: "12345",
          personaACargo: "MARLON BRANDON",
          numeroDeContacto: "3220201122",
          email: "MARLON@GMAIL.COM",
        },
      ],
      EquipoInvestigaciones: [
        {
          nombres: "KELLY BERMANNURY",
          apellido: "GALLEGO LEON",
          identificacion: 52098984,
          grado: "5",
          cargo: "Investigador principal",
          dedicacion: "5",
          grupos: "grupo de poder",
        },
      ],
      bibliografias: [
        {
          bibliografia: "google.com",
        },
        {
          bibliografia: "facebook.com",
        },
      ],
      estadoArte: "este es el estado del arte",
      grupos: [
        {
          nombreGrupo: "grupo de poder",
          lider: "Sergio Domínguez",
          codigo: "123",
          categoria: "A",
          antiguedad: "2",
          entidad: "salud",
        },
      ],
      informaciones: [
        {
          pregunta: "es viable construir un tren",
          impacto: "ninguno",
        },
      ],
      iniciarProyecto: [
        {
          comandante: usuarios[3]._id, // aqui firma el comandante
          nombreProyecto: "PROYECTO L",
          telefonoGestor: "3213321222",
          dependencia: "unidad x",
          email: "MarlaTorres@gmail.com",
          gestor: "Marla Torres",
          lugar: "BOGOTA",
          duracion: 3,
          linea: "gestión del riesgo",
          modelo: "Aplicada",
          programa: "Apoyo a la Misión",
          subprograma: "Proyectos de Desarrollo Espacial",
          avala: "CT. DIEGO ERNESTO CORTÉS GUAJE",
          centroDeInvestigacion: "CIAEC",
        },
      ],
      marcoConceptual: "este es un marco conceptual",
      metodologia: "esta es la metodologia del proyecto",
      objetivoGeneral: "objetivo general",
      objetivosEspecificos: [
        {
          descr: "objetivo especifico",
        },
      ],
      resultadosEsperados: "estos son los resultados esperados",
      productosEsperados: [
        {
          tipoProducto:
            "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
          rubroRelacionado: "Servicios Técnicos",
          descripcion: "DESCRIPCION DE REGISTRO DE PRODUCTO",
          partFuerza: 80,
          partOtros: 20,
          subActividad: "COMER",
        },
      ],
      resultadosPrevios: "estos son los resultados previos",
      resumen: "este es un resumen del proyecto",
      ValorTotal: 0,
      firmas: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      firmas_finalizar: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      preguntasFinalizacion: [
        {
          respuesta_preg_uno: "N/A",
          respuesta_preg_dos: "N/A",
          respuesta_preg_tres: "N/A",
          respuesta_preg_cuatro: "N/A",
          respuesta_preg_cinco: "N/A",
          firma_jefeCentro: false,
        },
      ],
      planteamiento: {
        planteamiento: "plantenamiento del problema",
        enQueConsiste: "en que consiste",
        porQueSeRequiere: "porque se requiere",
        paraQueDesarrollarlo: "porque si",
        beneficiosFAC: "muichos",
        utilidad: 999,
        inversion: 5,
      },
      riesgos: [
        {
          descripcion: "descripcion del riesgo",
          consecuencia: "consecuencias del riesgo",
          accion: "accion sugerida",
        },
      ],
      finalizado: false,
      bienes_servicios: false,
      date2: "23-12-2023",
      date_fin: "2023-12-23T17:26:18.802Z",
      date: "23-9-2023",
      date_inicio: "2023-09-23T17:26:18.802Z",
      preguntasBienesyServicios: [],
      observaciones_rubros: [],
      calificaciones: [],
      __v: 0,
    };

    const proyecto13Data = {
      Convocatoria: convocatorias[12]._id, // id de la convocatoria
      UserId: usuarios[1]._id, //usuario con rol de investigador
      ProyectoBloqueado: false,
      Seguimiento: false,
      AgregarDetallesRubros: [
        {
          idRubro: "621512ab16b44b00163fe47f",
          PerfilDelInvestigador: usuarios[5]._id,
          Formacion: "Maestria",
          Experiencia: "37 a 48 meses",
          NombreDelInvestigador: "LUISA FERNANDA MOLINA CARVAJAL",
          RolDelInvestigador: "Maestria",
          HorasSemanales: "43",
          DuracionEnMeses: "3",
          tipoDeRubro: "Efectivo",
          entidad: "INSTITUCION SALUD Y VIDA",
          Descripcion: "DESCRIPCION SE NECESITA",
          Justificacion: "JUSTIFICACION SE NECESITA",
          EntidadesCostos: 37571250,
          NombreRubro: "Personal Científico",
          listaRubros: [],
        },
        {
          idRubro: "621512ab16b44b00163fe480",
          PerfilDelInvestigador: "",
          Formacion: "",
          Experiencia: "",
          NombreDelInvestigador: "",
          RolDelInvestigador: "",
          tipoDeRubro: "Especie",
          entidad: "Fuerza Aérea Colombiana",
          HorasSemanales: "0",
          DuracionEnMeses: "3",
          Descripcion: "ESTA ES UNA DESCRIPCION DE PRUEBA",
          Justificacion: "ESTA ES UNA JUSTIFICACION",
          EntidadesCostos: 27000,
          NombreRubro: "Servicios Técnicos",
          listaRubros: [],
        },
      ],
      Entidades: [
        {
          nombre: "Fuerza Aérea Colombiana",
          nit: "899999102",
          personaACargo: "General Ramsés Rueda Rueda",
          numeroDeContacto: "(601) 3159800 ext 60015-60016",
          email: "atencionusuario@fac.mil.co",
        },
        {
          nombre: "INSTITUCION SALUD Y VIDA",
          nit: "12345",
          personaACargo: "MARLON BRANDON",
          numeroDeContacto: "3220201122",
          email: "MARLON@GMAIL.COM",
        },
      ],
      EquipoInvestigaciones: [
        {
          nombres: "KELLY BERMANNURY",
          apellido: "GALLEGO LEON",
          identificacion: 52098984,
          grado: "5",
          cargo: "Investigador principal",
          dedicacion: "5",
          grupos: "grupo de poder",
        },
      ],
      bibliografias: [
        {
          bibliografia: "google.com",
        },
        {
          bibliografia: "facebook.com",
        },
      ],
      estadoArte: "este es el estado del arte",
      grupos: [
        {
          nombreGrupo: "grupo de poder",
          lider: "Sergio Domínguez",
          codigo: "123",
          categoria: "A",
          antiguedad: "2",
          entidad: "salud",
        },
      ],
      informaciones: [
        {
          pregunta: "es viable construir un tren",
          impacto: "ninguno",
        },
      ],
      iniciarProyecto: [
        {
          comandante: usuarios[3]._id, // aqui firma el comandante
          nombreProyecto: "PROYECTO M",
          telefonoGestor: "3213321222",
          dependencia: "unidad x",
          email: "MarlaTorres@gmail.com",
          gestor: "Marla Torres",
          lugar: "BOGOTA",
          duracion: 3,
          linea: "gestión del riesgo",
          modelo: "Aplicada",
          programa: "Apoyo a la Misión",
          subprograma: "Proyectos de Desarrollo Espacial",
          avala: "CT. DIEGO ERNESTO CORTÉS GUAJE",
          centroDeInvestigacion: "CIAEC",
        },
      ],
      marcoConceptual: "este es un marco conceptual",
      metodologia: "esta es la metodologia del proyecto",
      objetivoGeneral: "objetivo general",
      objetivosEspecificos: [
        {
          descr: "objetivo especifico",
        },
      ],
      resultadosEsperados: "estos son los resultados esperados",
      productosEsperados: [
        {
          tipoProducto:
            "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
          rubroRelacionado: "Servicios Técnicos",
          descripcion: "DESCRIPCION DE REGISTRO DE PRODUCTO",
          partFuerza: 80,
          partOtros: 20,
          subActividad: "COMER",
        },
      ],
      resultadosPrevios: "estos son los resultados previos",
      resumen: "este es un resumen del proyecto",
      ValorTotal: 0,
      firmas: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      firmas_finalizar: [
        {
          name: "Investigador",
          idQuienFirma: usuarios[1]._id, // id del investigador actual que lo esta haciendo
          status: false,
        },
        {
          name: "Investigador Principal",
          idQuienFirma: usuarios[8]._id, //id del usuario investigador  que se asigne para ser el investigador principal
          status: false,
        },
        {
          name: "Comandante",
          idQuienFirma: usuarios[3]._id, // aqui firma el comandante
          status: false,
        },
        {
          name: "GestorACTI",
          idQuienFirma: usuarios[9]._id, // id del usuario que tambien tiene que ser investigador
          status: false,
        },
      ],
      preguntasFinalizacion: [
        {
          respuesta_preg_uno: "N/A",
          respuesta_preg_dos: "N/A",
          respuesta_preg_tres: "N/A",
          respuesta_preg_cuatro: "N/A",
          respuesta_preg_cinco: "N/A",
          firma_jefeCentro: false,
        },
      ],
      planteamiento: {
        planteamiento: "plantenamiento del problema",
        enQueConsiste: "en que consiste",
        porQueSeRequiere: "porque se requiere",
        paraQueDesarrollarlo: "porque si",
        beneficiosFAC: "muichos",
        utilidad: 999,
        inversion: 5,
      },
      riesgos: [
        {
          descripcion: "descripcion del riesgo",
          consecuencia: "consecuencias del riesgo",
          accion: "accion sugerida",
        },
      ],
      finalizado: false,
      bienes_servicios: false,
      date2: "23-12-2023",
      date_fin: "2023-12-23T17:26:18.802Z",
      date: "23-9-2023",
      date_inicio: "2023-09-23T17:26:18.802Z",
      preguntasBienesyServicios: [],
      observaciones_rubros: [],
      calificaciones: [],
      __v: 0,
    };

    // Llena la base de datos con el proyecto ficticio
    await Proyecto.create(proyectoData);
    await Proyecto.create(proyecto2Data);
    await Proyecto.create(proyecto3Data);
    await Proyecto.create(proyecto4Data);
    await Proyecto.create(proyecto5Data);
    await Proyecto.create(proyecto6Data);
    await Proyecto.create(proyecto7Data);
    await Proyecto.create(proyecto8Data);
    await Proyecto.create(proyecto9Data);
    await Proyecto.create(proyecto10Data);
    await Proyecto.create(proyecto11Data);
    await Proyecto.create(proyecto12Data);
    await Proyecto.create(proyecto13Data);

    console.log("Proyectos sembrados exitosamente");
  } catch (error) {
    console.error("Error al sembrar el proyecto:", error);
  } finally {
    // Cierra la conexión a la base de datos
    disconnectDatabase();
  }
}

// Llama a la función para sembrar el proyecto
seedProyecto();
