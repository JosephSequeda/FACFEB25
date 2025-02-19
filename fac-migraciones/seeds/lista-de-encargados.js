const { connectDatabase, disconnectDatabase } = require("../utils/db.js");
const InvEndorser = require("../src/models/invendorsers.js");
const Convocatoria = require("../src/models/convocatoria");

async function seedEncargados() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    // Obtener las convocatorias creadas
    const convocatorias = await Convocatoria.find();

    const encargadosData = [
      {
        descr: "TC. SONIA RUTH RINCON URBINA",
        Convocatoria: convocatorias[0]._id,
      },
      { descr: "Carlos Andrés Franco", Convocatoria: convocatorias[0]._id },
      {
        descr: "TC. JORGE GIOVANNI JIMENEZ SANCHEZ",
        Convocatoria: convocatorias[0]._id,
      },
      {
        descr: "CT. DIEGO ERNESTO CORTÉS GUAJE",
        Convocatoria: convocatorias[0]._id,
      },
      {
        descr: "TC. RICHARD HUMBERTO CÁCERES LEÓN",
        Convocatoria: convocatorias[0]._id,
      },
      {
        descr: "TC. JIMMY ANDERSON FLÓREZ",
        Convocatoria: convocatorias[0]._id,
      },
      {
        descr: "TC. SONIA RUTH RINCON URBINA",
        Convocatoria: convocatorias[1]._id,
      },
      { descr: "Carlos Andrés Franco", Convocatoria: convocatorias[1]._id },
      {
        descr: "TC. JORGE GIOVANNI JIMENEZ SANCHEZ",
        Convocatoria: convocatorias[1]._id,
      },
      {
        descr: "CT. DIEGO ERNESTO CORTÉS GUAJE",
        Convocatoria: convocatorias[1]._id,
      },
      {
        descr: "TC. RICHARD HUMBERTO CÁCERES LEÓN",
        Convocatoria: convocatorias[1]._id,
      },
      {
        descr: "TC. JIMMY ANDERSON FLÓREZ",
        Convocatoria: convocatorias[1]._id,
      },
      {
        descr: "TC. SONIA RUTH RINCON URBINA",
        Convocatoria: convocatorias[2]._id,
      },
      { descr: "Carlos Andrés Franco", Convocatoria: convocatorias[2]._id },
      {
        descr: "TC. JORGE GIOVANNI JIMENEZ SANCHEZ",
        Convocatoria: convocatorias[2]._id,
      },
      {
        descr: "CT. DIEGO ERNESTO CORTÉS GUAJE",
        Convocatoria: convocatorias[2]._id,
      },
      {
        descr: "TC. RICHARD HUMBERTO CÁCERES LEÓN",
        Convocatoria: convocatorias[2]._id,
      },
      {
        descr: "TC. JIMMY ANDERSON FLÓREZ",
        Convocatoria: convocatorias[2]._id,
      },
      {
        descr: "TC. SONIA RUTH RINCON URBINA",
        Convocatoria: convocatorias[3]._id,
      },
      { descr: "Carlos Andrés Franco", Convocatoria: convocatorias[3]._id },
      {
        descr: "TC. JORGE GIOVANNI JIMENEZ SANCHEZ",
        Convocatoria: convocatorias[3]._id,
      },
      {
        descr: "CT. DIEGO ERNESTO CORTÉS GUAJE",
        Convocatoria: convocatorias[3]._id,
      },
      {
        descr: "TC. RICHARD HUMBERTO CÁCERES LEÓN",
        Convocatoria: convocatorias[3]._id,
      },
      {
        descr: "TC. JIMMY ANDERSON FLÓREZ",
        Convocatoria: convocatorias[3]._id,
      },
      {
        descr: "TC. SONIA RUTH RINCON URBINA",
        Convocatoria: convocatorias[4]._id,
      },
      { descr: "Carlos Andrés Franco", Convocatoria: convocatorias[4]._id },
      {
        descr: "TC. JORGE GIOVANNI JIMENEZ SANCHEZ",
        Convocatoria: convocatorias[4]._id,
      },
      {
        descr: "CT. DIEGO ERNESTO CORTÉS GUAJE",
        Convocatoria: convocatorias[4]._id,
      },
      {
        descr: "TC. RICHARD HUMBERTO CÁCERES LEÓN",
        Convocatoria: convocatorias[4]._id,
      },
      {
        descr: "TC. JIMMY ANDERSON FLÓREZ",
        Convocatoria: convocatorias[4]._id,
      },
      {
        descr: "TC. SONIA RUTH RINCON URBINA",
        Convocatoria: convocatorias[5]._id,
      },
      { descr: "Carlos Andrés Franco", Convocatoria: convocatorias[5]._id },
      {
        descr: "TC. JORGE GIOVANNI JIMENEZ SANCHEZ",
        Convocatoria: convocatorias[5]._id,
      },
      {
        descr: "CT. DIEGO ERNESTO CORTÉS GUAJE",
        Convocatoria: convocatorias[5]._id,
      },
      {
        descr: "TC. RICHARD HUMBERTO CÁCERES LEÓN",
        Convocatoria: convocatorias[5]._id,
      },
      {
        descr: "TC. JIMMY ANDERSON FLÓREZ",
        Convocatoria: convocatorias[5]._id,
      },
      {
        descr: "TC. SONIA RUTH RINCON URBINA",
        Convocatoria: convocatorias[6]._id,
      },
      { descr: "Carlos Andrés Franco", Convocatoria: convocatorias[6]._id },
      {
        descr: "TC. JORGE GIOVANNI JIMENEZ SANCHEZ",
        Convocatoria: convocatorias[6]._id,
      },
      {
        descr: "CT. DIEGO ERNESTO CORTÉS GUAJE",
        Convocatoria: convocatorias[6]._id,
      },
      {
        descr: "TC. RICHARD HUMBERTO CÁCERES LEÓN",
        Convocatoria: convocatorias[6]._id,
      },
      {
        descr: "TC. JIMMY ANDERSON FLÓREZ",
        Convocatoria: convocatorias[6]._id,
      },
      {
        descr: "TC. SONIA RUTH RINCON URBINA",
        Convocatoria: convocatorias[7]._id,
      },
      { descr: "Carlos Andrés Franco", Convocatoria: convocatorias[7]._id },
      {
        descr: "TC. JORGE GIOVANNI JIMENEZ SANCHEZ",
        Convocatoria: convocatorias[7]._id,
      },
      {
        descr: "CT. DIEGO ERNESTO CORTÉS GUAJE",
        Convocatoria: convocatorias[7]._id,
      },
      {
        descr: "TC. RICHARD HUMBERTO CÁCERES LEÓN",
        Convocatoria: convocatorias[7]._id,
      },
      {
        descr: "TC. JIMMY ANDERSON FLÓREZ",
        Convocatoria: convocatorias[7]._id,
      },
      {
        descr: "TC. SONIA RUTH RINCON URBINA",
        Convocatoria: convocatorias[8]._id,
      },
      { descr: "Carlos Andrés Franco", Convocatoria: convocatorias[8]._id },
      {
        descr: "TC. JORGE GIOVANNI JIMENEZ SANCHEZ",
        Convocatoria: convocatorias[8]._id,
      },
      {
        descr: "CT. DIEGO ERNESTO CORTÉS GUAJE",
        Convocatoria: convocatorias[8]._id,
      },
      {
        descr: "TC. RICHARD HUMBERTO CÁCERES LEÓN",
        Convocatoria: convocatorias[8]._id,
      },
      {
        descr: "TC. JIMMY ANDERSON FLÓREZ",
        Convocatoria: convocatorias[8]._id,
      },
      {
        descr: "TC. SONIA RUTH RINCON URBINA",
        Convocatoria: convocatorias[9]._id,
      },
      { descr: "Carlos Andrés Franco", Convocatoria: convocatorias[9]._id },
      {
        descr: "TC. JORGE GIOVANNI JIMENEZ SANCHEZ",
        Convocatoria: convocatorias[9]._id,
      },
      {
        descr: "CT. DIEGO ERNESTO CORTÉS GUAJE",
        Convocatoria: convocatorias[9]._id,
      },
      {
        descr: "TC. RICHARD HUMBERTO CÁCERES LEÓN",
        Convocatoria: convocatorias[9]._id,
      },
      {
        descr: "TC. JIMMY ANDERSON FLÓREZ",
        Convocatoria: convocatorias[9]._id,
      },
      {
        descr: "TC. SONIA RUTH RINCON URBINA",
        Convocatoria: convocatorias[10]._id,
      },
      { descr: "Carlos Andrés Franco", Convocatoria: convocatorias[10]._id },
      {
        descr: "TC. JORGE GIOVANNI JIMENEZ SANCHEZ",
        Convocatoria: convocatorias[10]._id,
      },
      {
        descr: "CT. DIEGO ERNESTO CORTÉS GUAJE",
        Convocatoria: convocatorias[10]._id,
      },
      {
        descr: "TC. RICHARD HUMBERTO CÁCERES LEÓN",
        Convocatoria: convocatorias[10]._id,
      },
      {
        descr: "TC. JIMMY ANDERSON FLÓREZ",
        Convocatoria: convocatorias[10]._id,
      },
      {
        descr: "TC. SONIA RUTH RINCON URBINA",
        Convocatoria: convocatorias[11]._id,
      },
      { descr: "Carlos Andrés Franco", Convocatoria: convocatorias[11]._id },
      {
        descr: "TC. JORGE GIOVANNI JIMENEZ SANCHEZ",
        Convocatoria: convocatorias[11]._id,
      },
      {
        descr: "CT. DIEGO ERNESTO CORTÉS GUAJE",
        Convocatoria: convocatorias[11]._id,
      },
      {
        descr: "TC. RICHARD HUMBERTO CÁCERES LEÓN",
        Convocatoria: convocatorias[11]._id,
      },
      {
        descr: "TC. JIMMY ANDERSON FLÓREZ",
        Convocatoria: convocatorias[11]._id,
      },
      {
        descr: "TC. SONIA RUTH RINCON URBINA",
        Convocatoria: convocatorias[12]._id,
      },
      { descr: "Carlos Andrés Franco", Convocatoria: convocatorias[12]._id },
      {
        descr: "TC. JORGE GIOVANNI JIMENEZ SANCHEZ",
        Convocatoria: convocatorias[12]._id,
      },
      {
        descr: "CT. DIEGO ERNESTO CORTÉS GUAJE",
        Convocatoria: convocatorias[12]._id,
      },
      {
        descr: "TC. RICHARD HUMBERTO CÁCERES LEÓN",
        Convocatoria: convocatorias[12]._id,
      },
      {
        descr: "TC. JIMMY ANDERSON FLÓREZ",
        Convocatoria: convocatorias[12]._id,
      },
    ];

    await InvEndorser.insertMany(encargadosData);

    console.log("Encargados seeded successfully");
  } catch (error) {
    console.error("Error seeding Encargados:", error);
  } finally {
    disconnectDatabase();
  }
}

seedEncargados();
