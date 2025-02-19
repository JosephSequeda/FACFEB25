const { connectDatabase, disconnectDatabase } = require("../utils/db.js");
const InvProgram = require("../src/models/invprograms");
const Convocatoria = require("../src/models/convocatoria");

async function seedProgramasInvestigacion() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    // Obtener las convocatorias creadas
    const convocatorias = await Convocatoria.find();

    const programasData = [
      {
        descr: "Seguridad Operacional en Ambientes  Extremos",
        Convocatoria: convocatorias[0]._id,
      },
      { descr: "Apoyo a la Misión", Convocatoria: convocatorias[0]._id },
      { descr: "Ventaja Tecnológica", Convocatoria: convocatorias[0]._id },
      { descr: "Programa Espacial FAC", Convocatoria: convocatorias[0]._id },
      {
        descr: "Seguridad Operacional en Ambientes  Extremos",
        Convocatoria: convocatorias[1]._id,
      },
      { descr: "Apoyo a la Misión", Convocatoria: convocatorias[1]._id },
      { descr: "Ventaja Tecnológica", Convocatoria: convocatorias[1]._id },
      { descr: "Programa Espacial FAC", Convocatoria: convocatorias[1]._id },
      {
        descr: "Seguridad Operacional en Ambientes  Extremos",
        Convocatoria: convocatorias[2]._id,
      },
      { descr: "Apoyo a la Misión", Convocatoria: convocatorias[2]._id },
      { descr: "Ventaja Tecnológica", Convocatoria: convocatorias[2]._id },
      { descr: "Programa Espacial FAC", Convocatoria: convocatorias[2]._id },
      {
        descr: "Seguridad Operacional en Ambientes  Extremos",
        Convocatoria: convocatorias[3]._id,
      },
      { descr: "Apoyo a la Misión", Convocatoria: convocatorias[3]._id },
      { descr: "Ventaja Tecnológica", Convocatoria: convocatorias[3]._id },
      { descr: "Programa Espacial FAC", Convocatoria: convocatorias[3]._id },
      {
        descr: "Seguridad Operacional en Ambientes  Extremos",
        Convocatoria: convocatorias[4]._id,
      },
      { descr: "Apoyo a la Misión", Convocatoria: convocatorias[4]._id },
      { descr: "Ventaja Tecnológica", Convocatoria: convocatorias[4]._id },
      { descr: "Programa Espacial FAC", Convocatoria: convocatorias[4]._id },
      {
        descr: "Seguridad Operacional en Ambientes  Extremos",
        Convocatoria: convocatorias[5]._id,
      },
      { descr: "Apoyo a la Misión", Convocatoria: convocatorias[5]._id },
      { descr: "Ventaja Tecnológica", Convocatoria: convocatorias[5]._id },
      { descr: "Programa Espacial FAC", Convocatoria: convocatorias[5]._id },
      {
        descr: "Seguridad Operacional en Ambientes  Extremos",
        Convocatoria: convocatorias[6]._id,
      },
      { descr: "Apoyo a la Misión", Convocatoria: convocatorias[6]._id },
      { descr: "Ventaja Tecnológica", Convocatoria: convocatorias[6]._id },
      { descr: "Programa Espacial FAC", Convocatoria: convocatorias[6]._id },
      {
        descr: "Seguridad Operacional en Ambientes  Extremos",
        Convocatoria: convocatorias[7]._id,
      },
      { descr: "Apoyo a la Misión", Convocatoria: convocatorias[7]._id },
      { descr: "Ventaja Tecnológica", Convocatoria: convocatorias[7]._id },
      { descr: "Programa Espacial FAC", Convocatoria: convocatorias[7]._id },
      {
        descr: "Seguridad Operacional en Ambientes  Extremos",
        Convocatoria: convocatorias[8]._id,
      },
      { descr: "Apoyo a la Misión", Convocatoria: convocatorias[8]._id },
      { descr: "Ventaja Tecnológica", Convocatoria: convocatorias[8]._id },
      { descr: "Programa Espacial FAC", Convocatoria: convocatorias[8]._id },
      {
        descr: "Seguridad Operacional en Ambientes  Extremos",
        Convocatoria: convocatorias[9]._id,
      },
      { descr: "Apoyo a la Misión", Convocatoria: convocatorias[9]._id },
      { descr: "Ventaja Tecnológica", Convocatoria: convocatorias[9]._id },
      { descr: "Programa Espacial FAC", Convocatoria: convocatorias[9]._id },
      {
        descr: "Seguridad Operacional en Ambientes  Extremos",
        Convocatoria: convocatorias[10]._id,
      },
      { descr: "Apoyo a la Misión", Convocatoria: convocatorias[10]._id },
      { descr: "Ventaja Tecnológica", Convocatoria: convocatorias[10]._id },
      { descr: "Programa Espacial FAC", Convocatoria: convocatorias[10]._id },
      {
        descr: "Seguridad Operacional en Ambientes  Extremos",
        Convocatoria: convocatorias[11]._id,
      },
      { descr: "Apoyo a la Misión", Convocatoria: convocatorias[11]._id },
      { descr: "Ventaja Tecnológica", Convocatoria: convocatorias[11]._id },
      { descr: "Programa Espacial FAC", Convocatoria: convocatorias[11]._id },
      {
        descr: "Seguridad Operacional en Ambientes  Extremos",
        Convocatoria: convocatorias[12]._id,
      },
      { descr: "Apoyo a la Misión", Convocatoria: convocatorias[12]._id },
      { descr: "Ventaja Tecnológica", Convocatoria: convocatorias[12]._id },
      { descr: "Programa Espacial FAC", Convocatoria: convocatorias[12]._id },
    ];

    await InvProgram.insertMany(programasData);

    console.log("Programas de Investigacion seeded successfully");
  } catch (error) {
    console.error("Error seeding Programas de Investigacion:", error);
  } finally {
    disconnectDatabase();
  }
}

seedProgramasInvestigacion();
