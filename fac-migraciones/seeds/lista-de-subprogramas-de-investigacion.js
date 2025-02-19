const { connectDatabase, disconnectDatabase } = require("../utils/db.js");
const InvSubprogram = require("../src/models/invsubprograms.js");
const Convocatoria = require("../src/models/convocatoria");

async function seedSubProgramasInvestigacion() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    // Obtener las convocatorias creadas
    const convocatorias = await Convocatoria.find();

    const programasData = [
      {
        descr: "Suficiencia Institucional",
        Convocatoria: convocatorias[0]._id,
      },
      { descr: "Programa Antártico FAC", Convocatoria: convocatorias[0]._id },
      { descr: "Gestión Administrativa", Convocatoria: convocatorias[0]._id },
      { descr: "Gestión TH", Convocatoria: convocatorias[0]._id },
      { descr: "Talento Humano", Convocatoria: convocatorias[0]._id },
      {
        descr: "Suficiencia Institucional",
        Convocatoria: convocatorias[1]._id,
      },
      { descr: "Programa Antártico FAC", Convocatoria: convocatorias[1]._id },
      { descr: "Gestión Administrativa", Convocatoria: convocatorias[1]._id },
      { descr: "Gestión TH", Convocatoria: convocatorias[1]._id },
      { descr: "Talento Humano", Convocatoria: convocatorias[1]._id },
      {
        descr: "Suficiencia Institucional",
        Convocatoria: convocatorias[2]._id,
      },
      { descr: "Programa Antártico FAC", Convocatoria: convocatorias[2]._id },
      { descr: "Gestión Administrativa", Convocatoria: convocatorias[2]._id },
      { descr: "Gestión TH", Convocatoria: convocatorias[2]._id },
      { descr: "Talento Humano", Convocatoria: convocatorias[2]._id },
      {
        descr: "Suficiencia Institucional",
        Convocatoria: convocatorias[3]._id,
      },
      { descr: "Programa Antártico FAC", Convocatoria: convocatorias[3]._id },
      { descr: "Gestión Administrativa", Convocatoria: convocatorias[3]._id },
      { descr: "Gestión TH", Convocatoria: convocatorias[3]._id },
      { descr: "Talento Humano", Convocatoria: convocatorias[3]._id },
      {
        descr: "Suficiencia Institucional",
        Convocatoria: convocatorias[4]._id,
      },
      { descr: "Programa Antártico FAC", Convocatoria: convocatorias[4]._id },
      { descr: "Gestión Administrativa", Convocatoria: convocatorias[4]._id },
      { descr: "Gestión TH", Convocatoria: convocatorias[4]._id },
      { descr: "Talento Humano", Convocatoria: convocatorias[4]._id },
      {
        descr: "Suficiencia Institucional",
        Convocatoria: convocatorias[5]._id,
      },
      { descr: "Programa Antártico FAC", Convocatoria: convocatorias[5]._id },
      { descr: "Gestión Administrativa", Convocatoria: convocatorias[5]._id },
      { descr: "Gestión TH", Convocatoria: convocatorias[5]._id },
      { descr: "Talento Humano", Convocatoria: convocatorias[5]._id },
      {
        descr: "Suficiencia Institucional",
        Convocatoria: convocatorias[6]._id,
      },
      { descr: "Programa Antártico FAC", Convocatoria: convocatorias[6]._id },
      { descr: "Gestión Administrativa", Convocatoria: convocatorias[6]._id },
      { descr: "Gestión TH", Convocatoria: convocatorias[6]._id },
      { descr: "Talento Humano", Convocatoria: convocatorias[6]._id },
      {
        descr: "Suficiencia Institucional",
        Convocatoria: convocatorias[7]._id,
      },
      { descr: "Programa Antártico FAC", Convocatoria: convocatorias[7]._id },
      { descr: "Gestión Administrativa", Convocatoria: convocatorias[7]._id },
      { descr: "Gestión TH", Convocatoria: convocatorias[7]._id },
      { descr: "Talento Humano", Convocatoria: convocatorias[7]._id },
      {
        descr: "Suficiencia Institucional",
        Convocatoria: convocatorias[8]._id,
      },
      { descr: "Programa Antártico FAC", Convocatoria: convocatorias[8]._id },
      { descr: "Gestión Administrativa", Convocatoria: convocatorias[8]._id },
      { descr: "Gestión TH", Convocatoria: convocatorias[8]._id },
      { descr: "Talento Humano", Convocatoria: convocatorias[8]._id },
      {
        descr: "Suficiencia Institucional",
        Convocatoria: convocatorias[9]._id,
      },
      { descr: "Programa Antártico FAC", Convocatoria: convocatorias[9]._id },
      { descr: "Gestión Administrativa", Convocatoria: convocatorias[9]._id },
      { descr: "Gestión TH", Convocatoria: convocatorias[9]._id },
      { descr: "Talento Humano", Convocatoria: convocatorias[9]._id },
      {
        descr: "Suficiencia Institucional",
        Convocatoria: convocatorias[10]._id,
      },
      { descr: "Programa Antártico FAC", Convocatoria: convocatorias[10]._id },
      { descr: "Gestión Administrativa", Convocatoria: convocatorias[10]._id },
      { descr: "Gestión TH", Convocatoria: convocatorias[10]._id },
      { descr: "Talento Humano", Convocatoria: convocatorias[10]._id },
      {
        descr: "Suficiencia Institucional",
        Convocatoria: convocatorias[11]._id,
      },
      { descr: "Programa Antártico FAC", Convocatoria: convocatorias[11]._id },
      { descr: "Gestión Administrativa", Convocatoria: convocatorias[11]._id },
      { descr: "Gestión TH", Convocatoria: convocatorias[11]._id },
      { descr: "Talento Humano", Convocatoria: convocatorias[11]._id },
      {
        descr: "Suficiencia Institucional",
        Convocatoria: convocatorias[12]._id,
      },
      { descr: "Programa Antártico FAC", Convocatoria: convocatorias[12]._id },
      { descr: "Gestión Administrativa", Convocatoria: convocatorias[12]._id },
      { descr: "Gestión TH", Convocatoria: convocatorias[12]._id },
      { descr: "Talento Humano", Convocatoria: convocatorias[12]._id },
    ];

    await InvSubprogram.insertMany(programasData);

    console.log("Subprogramas de Investigacion seeded successfully");
  } catch (error) {
    console.error("Error seeding Subprogramas de Investigacion:", error);
  } finally {
    disconnectDatabase();
  }
}

seedSubProgramasInvestigacion();
