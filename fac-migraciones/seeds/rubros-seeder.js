// seeds/rubros-seeder.js
const { connectDatabase, disconnectDatabase } = require("../utils/db.js");
const ProjectEntrie = require("../src/models/project-entry");
const Convocatoria = require("../src/models/convocatoria");

async function seedRubros() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    // Obtener las convocatorias creadas
    const convocatorias = await Convocatoria.find();
    
    if (!convocatorias.length) {
      console.log("No hay convocatorias disponibles para asociar los rubros.");
      return;
    }

    const rubrosData = [
      "Personal Científico", 
      "Servicios Técnicos", 
      "Equipos", 
      "Materiales e Insumos", 
      "Adecuación de Infraestructura", 
      "Software", 
      "Salidas de Campo", 
      "Eventos Académicos", 
      "Publicaciones", 
      "Gastos de propiedad intelectual", 
      "Bibliografía", 
      "Gastos Operativos y/o Administrativos", 
      "Seguimiento y divulgación", 
      "Apoyo logístico", 
      "Capacitaciones", 
      "Membresías a sociedades científicas", 
      "Certificaciones", 
      "Otros"
    ];

    // Iteramos sobre las convocatorias
    for (const convocatoria of convocatorias) {
      const rubros = rubrosData.map(descr => ({
        descr, 
        Convocatoria: convocatoria._id
      }));

      await ProjectEntrie.insertMany(rubros); // Suponiendo que la colección de rubros es ProjectEntrie
      console.log(`Rubros insertados para la convocatoria ${convocatoria._id}`);
    }

    console.log("Rubros sembrados exitosamente");
  } catch (error) {
    console.error("Error sembrando rubros:", error);
  } finally {
    disconnectDatabase();
  }
}

seedRubros();
