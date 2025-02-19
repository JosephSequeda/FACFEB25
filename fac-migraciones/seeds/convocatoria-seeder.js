// seeds/convocatoria-seeder.js
const Convocatoria = require("../src/models/convocatoria.js");
const { connectDatabase, disconnectDatabase } = require("../utils/db.js");

async function seedConvocatoria() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    // Verificar si ya existen registros
    const existingConvocatorias = await Convocatoria.find({});

    if (existingConvocatorias.length > 0) {
      console.log('Las convocatorias ya existen, no se insertan nuevos registros.');
      return;  // Si ya existen, no insertamos nuevos registros
    }

    const convocatoriaData = [
      { name: "Convocatoria Default", Descripcion: "Esta es una convocatoria predeterminada" },
      { name: "Convocatoria A", Descripcion: "Esta es una convocatoria predeterminada" },
      { name: "Convocatoria B", Descripcion: "Esta es una convocatoria predeterminada" },
      { name: "Convocatoria C", Descripcion: "Esta es una convocatoria predeterminada" },
      { name: "Convocatoria D", Descripcion: "Esta es una convocatoria predeterminada" },
      { name: "Convocatoria E", Descripcion: "Esta es una convocatoria predeterminada" },
      { name: "Convocatoria F", Descripcion: "Esta es una convocatoria predeterminada" },
      { name: "Convocatoria G", Descripcion: "Esta es una convocatoria predeterminada" },
      { name: "Convocatoria H", Descripcion: "Esta es una convocatoria predeterminada" },
      { name: "Convocatoria I", Descripcion: "Esta es una convocatoria predeterminada" },
      { name: "Convocatoria J", Descripcion: "Esta es una convocatoria predeterminada" },
      { name: "Convocatoria K", Descripcion: "Esta es una convocatoria predeterminada" },
      { name: "Convocatoria L", Descripcion: "Esta es una convocatoria predeterminada" }
    ];

    await Convocatoria.insertMany(convocatoriaData);

    console.log("Convocatoria seeded successfully");
  } catch (error) {
    console.error("Error seeding Convocatoria:", error);
  } finally {
    disconnectDatabase();
  }
}

seedConvocatoria();
