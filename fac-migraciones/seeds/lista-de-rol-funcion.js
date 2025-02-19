const { connectDatabase, disconnectDatabase } = require("../utils/db.js");
const InvTeamPersonPosition = require("../src/models/invteampersonpositions");
const Convocatoria = require("../src/models/convocatoria");

async function seedRolFuncion() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    // Obtener las convocatorias creadas
    const convocatorias = await Convocatoria.find();

    const rolfuncionData = [
      { descr: "Investigador principal", Convocatoria: convocatorias[0]._id },
      { descr: "Co-investigador", Convocatoria: convocatorias[0]._id },
      { descr: "Personal Financiero", Convocatoria: convocatorias[0]._id },
      { descr: "Técnico", Convocatoria: convocatorias[0]._id },
      { descr: "Investigador principal", Convocatoria: convocatorias[1]._id },
      { descr: "Co-investigador", Convocatoria: convocatorias[1]._id },
      { descr: "Personal Financiero", Convocatoria: convocatorias[1]._id },
      { descr: "Técnico", Convocatoria: convocatorias[1]._id },
      { descr: "Investigador principal", Convocatoria: convocatorias[2]._id },
      { descr: "Co-investigador", Convocatoria: convocatorias[2]._id },
      { descr: "Personal Financiero", Convocatoria: convocatorias[2]._id },
      { descr: "Técnico", Convocatoria: convocatorias[2]._id },
      { descr: "Investigador principal", Convocatoria: convocatorias[3]._id },
      { descr: "Co-investigador", Convocatoria: convocatorias[3]._id },
      { descr: "Personal Financiero", Convocatoria: convocatorias[3]._id },
      { descr: "Técnico", Convocatoria: convocatorias[3]._id },
      { descr: "Investigador principal", Convocatoria: convocatorias[4]._id },
      { descr: "Co-investigador", Convocatoria: convocatorias[4]._id },
      { descr: "Personal Financiero", Convocatoria: convocatorias[4]._id },
      { descr: "Técnico", Convocatoria: convocatorias[4]._id },
      { descr: "Investigador principal", Convocatoria: convocatorias[5]._id },
      { descr: "Co-investigador", Convocatoria: convocatorias[5]._id },
      { descr: "Personal Financiero", Convocatoria: convocatorias[5]._id },
      { descr: "Técnico", Convocatoria: convocatorias[5]._id },
      { descr: "Investigador principal", Convocatoria: convocatorias[6]._id },
      { descr: "Co-investigador", Convocatoria: convocatorias[6]._id },
      { descr: "Personal Financiero", Convocatoria: convocatorias[6]._id },
      { descr: "Técnico", Convocatoria: convocatorias[6]._id },
      { descr: "Investigador principal", Convocatoria: convocatorias[7]._id },
      { descr: "Co-investigador", Convocatoria: convocatorias[7]._id },
      { descr: "Personal Financiero", Convocatoria: convocatorias[7]._id },
      { descr: "Técnico", Convocatoria: convocatorias[7]._id },
      { descr: "Investigador principal", Convocatoria: convocatorias[8]._id },
      { descr: "Co-investigador", Convocatoria: convocatorias[8]._id },
      { descr: "Personal Financiero", Convocatoria: convocatorias[8]._id },
      { descr: "Técnico", Convocatoria: convocatorias[8]._id },
      { descr: "Investigador principal", Convocatoria: convocatorias[9]._id },
      { descr: "Co-investigador", Convocatoria: convocatorias[9]._id },
      { descr: "Personal Financiero", Convocatoria: convocatorias[9]._id },
      { descr: "Técnico", Convocatoria: convocatorias[9]._id },
      { descr: "Investigador principal", Convocatoria: convocatorias[10]._id },
      { descr: "Co-investigador", Convocatoria: convocatorias[10]._id },
      { descr: "Personal Financiero", Convocatoria: convocatorias[10]._id },
      { descr: "Técnico", Convocatoria: convocatorias[10]._id },
      { descr: "Investigador principal", Convocatoria: convocatorias[11]._id },
      { descr: "Co-investigador", Convocatoria: convocatorias[11]._id },
      { descr: "Personal Financiero", Convocatoria: convocatorias[11]._id },
      { descr: "Técnico", Convocatoria: convocatorias[11]._id },
      { descr: "Investigador principal", Convocatoria: convocatorias[12]._id },
      { descr: "Co-investigador", Convocatoria: convocatorias[12]._id },
      { descr: "Personal Financiero", Convocatoria: convocatorias[12]._id },
      { descr: "Técnico", Convocatoria: convocatorias[12]._id },
    ];

    await InvTeamPersonPosition.insertMany(rolfuncionData);

    console.log("Rol Funciones seeded successfully");
  } catch (error) {
    console.error("Error seeding Rol Funciones:", error);
  } finally {
    disconnectDatabase();
  }
}

seedRolFuncion();
