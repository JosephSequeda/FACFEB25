const { connectDatabase, disconnectDatabase } = require("../utils/db.js");
const InvType = require("../src/models/invtypes.js");
const Convocatoria = require("../src/models/convocatoria");

async function seedTiposDeInvestigacion() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    // Obtener las convocatorias creadas
    const convocatorias = await Convocatoria.find();

    const tiposdeinvestigacionData = [
      { descr: "Desarrollo Tecnológico", Convocatoria: convocatorias[0]._id },
      { descr: "Innovación", Convocatoria: convocatorias[0]._id },
      {
        descr: "Trabajo de Grado Apoyo Educativo",
        Convocatoria: convocatorias[0]._id,
      },
      { descr: "Aplicada", Convocatoria: convocatorias[0]._id },
      { descr: "Desarrollo Tecnológico", Convocatoria: convocatorias[1]._id },
      { descr: "Innovación", Convocatoria: convocatorias[1]._id },
      {
        descr: "Trabajo de Grado Apoyo Educativo",
        Convocatoria: convocatorias[1]._id,
      },
      { descr: "Aplicada", Convocatoria: convocatorias[1]._id },
      { descr: "Desarrollo Tecnológico", Convocatoria: convocatorias[2]._id },
      { descr: "Innovación", Convocatoria: convocatorias[2]._id },
      {
        descr: "Trabajo de Grado Apoyo Educativo",
        Convocatoria: convocatorias[2]._id,
      },
      { descr: "Aplicada", Convocatoria: convocatorias[2]._id },
      { descr: "Desarrollo Tecnológico", Convocatoria: convocatorias[3]._id },
      { descr: "Innovación", Convocatoria: convocatorias[3]._id },
      {
        descr: "Trabajo de Grado Apoyo Educativo",
        Convocatoria: convocatorias[3]._id,
      },
      { descr: "Aplicada", Convocatoria: convocatorias[3]._id },
      { descr: "Desarrollo Tecnológico", Convocatoria: convocatorias[4]._id },
      { descr: "Innovación", Convocatoria: convocatorias[4]._id },
      {
        descr: "Trabajo de Grado Apoyo Educativo",
        Convocatoria: convocatorias[4]._id,
      },
      { descr: "Aplicada", Convocatoria: convocatorias[4]._id },
      { descr: "Desarrollo Tecnológico", Convocatoria: convocatorias[5]._id },
      { descr: "Innovación", Convocatoria: convocatorias[5]._id },
      {
        descr: "Trabajo de Grado Apoyo Educativo",
        Convocatoria: convocatorias[5]._id,
      },
      { descr: "Aplicada", Convocatoria: convocatorias[5]._id },
      { descr: "Desarrollo Tecnológico", Convocatoria: convocatorias[6]._id },
      { descr: "Innovación", Convocatoria: convocatorias[6]._id },
      {
        descr: "Trabajo de Grado Apoyo Educativo",
        Convocatoria: convocatorias[6]._id,
      },
      { descr: "Aplicada", Convocatoria: convocatorias[6]._id },
      { descr: "Desarrollo Tecnológico", Convocatoria: convocatorias[7]._id },
      { descr: "Innovación", Convocatoria: convocatorias[7]._id },
      {
        descr: "Trabajo de Grado Apoyo Educativo",
        Convocatoria: convocatorias[7]._id,
      },
      { descr: "Aplicada", Convocatoria: convocatorias[7]._id },
      { descr: "Desarrollo Tecnológico", Convocatoria: convocatorias[8]._id },
      { descr: "Innovación", Convocatoria: convocatorias[8]._id },
      {
        descr: "Trabajo de Grado Apoyo Educativo",
        Convocatoria: convocatorias[8]._id,
      },
      { descr: "Aplicada", Convocatoria: convocatorias[8]._id },
      { descr: "Desarrollo Tecnológico", Convocatoria: convocatorias[9]._id },
      { descr: "Innovación", Convocatoria: convocatorias[9]._id },
      {
        descr: "Trabajo de Grado Apoyo Educativo",
        Convocatoria: convocatorias[9]._id,
      },
      { descr: "Aplicada", Convocatoria: convocatorias[9]._id },
      { descr: "Desarrollo Tecnológico", Convocatoria: convocatorias[10]._id },
      { descr: "Innovación", Convocatoria: convocatorias[10]._id },
      {
        descr: "Trabajo de Grado Apoyo Educativo",
        Convocatoria: convocatorias[10]._id,
      },
      { descr: "Aplicada", Convocatoria: convocatorias[10]._id },
      { descr: "Desarrollo Tecnológico", Convocatoria: convocatorias[11]._id },
      { descr: "Innovación", Convocatoria: convocatorias[11]._id },
      {
        descr: "Trabajo de Grado Apoyo Educativo",
        Convocatoria: convocatorias[11]._id,
      },
      { descr: "Aplicada", Convocatoria: convocatorias[11]._id },
      { descr: "Desarrollo Tecnológico", Convocatoria: convocatorias[12]._id },
      { descr: "Innovación", Convocatoria: convocatorias[12]._id },
      {
        descr: "Trabajo de Grado Apoyo Educativo",
        Convocatoria: convocatorias[12]._id,
      },
      { descr: "Aplicada", Convocatoria: convocatorias[12]._id },
    ];

    await InvType.insertMany(tiposdeinvestigacionData);

    console.log("Lista de tipos de investigacion seeded successfully");
  } catch (error) {
    console.error("Error seeding Lista de tipos de investigacion:", error);
  } finally {
    disconnectDatabase();
  }
}

seedTiposDeInvestigacion();
