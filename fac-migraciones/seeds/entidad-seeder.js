const Entidad = require("../src/models/entidad");
const { connectDatabase, disconnectDatabase } = require("../utils/db.js");

async function seedEntidad() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    const entidadData = [
      {
        nombre: "Fuerza Aeroespacial Colombiana",
        nit: "899999102",
        personaACargo: "General Ramsés Rueda Rueda",
        numeroDeContacto: "(601) 3159800 ext 60015-60016",
        email: "atencionusuario@fac.mil.co",
      },
    ];

    await Entidad.insertMany(entidadData);

    console.log("Entidad seeded successfully");
  } catch (error) {
    console.error("Error seeding Entidad:", error);
  } finally {
    disconnectDatabase();
  }
}

seedEntidad();
