const { connectDatabase, disconnectDatabase } = require("../utils/db.js");
const InvLine = require("../src/models/invlines.js");
const Convocatoria = require("../src/models/convocatoria");

async function seedLineasDeInvestigacion() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    // Obtener las convocatorias creadas
    const convocatorias = await Convocatoria.find();

    const tiposdeinvestigacionData = [
      {
        descr:
          "Diseño, Desarrollo y Certificación de  Productos Aeronáuticos Tipo I, II Y III",
        Convocatoria: convocatorias[0]._id,
      },
      {
        descr: "Impulso a la Industria Aeronáutica",
        Convocatoria: convocatorias[0]._id,
      },
      {
        descr: "Diseño, Desarrollo y Certificación de Simuladores",
        Convocatoria: convocatorias[0]._id,
      },
      {
        descr: "Gestión, Sistemas Logísticos e Investigación de Operaciones",
        Convocatoria: convocatorias[0]._id,
      },
      { descr: "Medicina Aeronáutica", Convocatoria: convocatorias[0]._id },
      { descr: "Seguridad Operacional", Convocatoria: convocatorias[0]._id },
      {
        descr:
          "Diseño, Desarrollo y Certificación de  Productos Aeronáuticos Tipo I, II Y III",
        Convocatoria: convocatorias[1]._id,
      },
      {
        descr: "Impulso a la Industria Aeronáutica",
        Convocatoria: convocatorias[1]._id,
      },
      {
        descr: "Diseño, Desarrollo y Certificación de Simuladores",
        Convocatoria: convocatorias[1]._id,
      },
      {
        descr: "Gestión, Sistemas Logísticos e Investigación de Operaciones",
        Convocatoria: convocatorias[1]._id,
      },
      { descr: "Medicina Aeronáutica", Convocatoria: convocatorias[1]._id },
      { descr: "Seguridad Operacional", Convocatoria: convocatorias[1]._id },
      {
        descr:
          "Diseño, Desarrollo y Certificación de  Productos Aeronáuticos Tipo I, II Y III",
        Convocatoria: convocatorias[2]._id,
      },
      {
        descr: "Impulso a la Industria Aeronáutica",
        Convocatoria: convocatorias[2]._id,
      },
      {
        descr: "Diseño, Desarrollo y Certificación de Simuladores",
        Convocatoria: convocatorias[2]._id,
      },
      {
        descr: "Gestión, Sistemas Logísticos e Investigación de Operaciones",
        Convocatoria: convocatorias[2]._id,
      },
      { descr: "Medicina Aeronáutica", Convocatoria: convocatorias[2]._id },
      { descr: "Seguridad Operacional", Convocatoria: convocatorias[2]._id },
      {
        descr:
          "Diseño, Desarrollo y Certificación de  Productos Aeronáuticos Tipo I, II Y III",
        Convocatoria: convocatorias[3]._id,
      },
      {
        descr: "Impulso a la Industria Aeronáutica",
        Convocatoria: convocatorias[3]._id,
      },
      {
        descr: "Diseño, Desarrollo y Certificación de Simuladores",
        Convocatoria: convocatorias[3]._id,
      },
      {
        descr: "Gestión, Sistemas Logísticos e Investigación de Operaciones",
        Convocatoria: convocatorias[3]._id,
      },
      { descr: "Medicina Aeronáutica", Convocatoria: convocatorias[3]._id },
      { descr: "Seguridad Operacional", Convocatoria: convocatorias[3]._id },
      {
        descr:
          "Diseño, Desarrollo y Certificación de  Productos Aeronáuticos Tipo I, II Y III",
        Convocatoria: convocatorias[4]._id,
      },
      {
        descr: "Impulso a la Industria Aeronáutica",
        Convocatoria: convocatorias[4]._id,
      },
      {
        descr: "Diseño, Desarrollo y Certificación de Simuladores",
        Convocatoria: convocatorias[4]._id,
      },
      {
        descr: "Gestión, Sistemas Logísticos e Investigación de Operaciones",
        Convocatoria: convocatorias[4]._id,
      },
      { descr: "Medicina Aeronáutica", Convocatoria: convocatorias[4]._id },
      { descr: "Seguridad Operacional", Convocatoria: convocatorias[4]._id },
      {
        descr:
          "Diseño, Desarrollo y Certificación de  Productos Aeronáuticos Tipo I, II Y III",
        Convocatoria: convocatorias[5]._id,
      },
      {
        descr: "Impulso a la Industria Aeronáutica",
        Convocatoria: convocatorias[5]._id,
      },
      {
        descr: "Diseño, Desarrollo y Certificación de Simuladores",
        Convocatoria: convocatorias[5]._id,
      },
      {
        descr: "Gestión, Sistemas Logísticos e Investigación de Operaciones",
        Convocatoria: convocatorias[5]._id,
      },
      { descr: "Medicina Aeronáutica", Convocatoria: convocatorias[5]._id },
      { descr: "Seguridad Operacional", Convocatoria: convocatorias[5]._id },
      {
        descr:
          "Diseño, Desarrollo y Certificación de  Productos Aeronáuticos Tipo I, II Y III",
        Convocatoria: convocatorias[6]._id,
      },
      {
        descr: "Impulso a la Industria Aeronáutica",
        Convocatoria: convocatorias[6]._id,
      },
      {
        descr: "Diseño, Desarrollo y Certificación de Simuladores",
        Convocatoria: convocatorias[6]._id,
      },
      {
        descr: "Gestión, Sistemas Logísticos e Investigación de Operaciones",
        Convocatoria: convocatorias[6]._id,
      },
      { descr: "Medicina Aeronáutica", Convocatoria: convocatorias[6]._id },
      { descr: "Seguridad Operacional", Convocatoria: convocatorias[6]._id },
      {
        descr:
          "Diseño, Desarrollo y Certificación de  Productos Aeronáuticos Tipo I, II Y III",
        Convocatoria: convocatorias[7]._id,
      },
      {
        descr: "Impulso a la Industria Aeronáutica",
        Convocatoria: convocatorias[7]._id,
      },
      {
        descr: "Diseño, Desarrollo y Certificación de Simuladores",
        Convocatoria: convocatorias[7]._id,
      },
      {
        descr: "Gestión, Sistemas Logísticos e Investigación de Operaciones",
        Convocatoria: convocatorias[7]._id,
      },
      { descr: "Medicina Aeronáutica", Convocatoria: convocatorias[7]._id },
      { descr: "Seguridad Operacional", Convocatoria: convocatorias[7]._id },
      {
        descr:
          "Diseño, Desarrollo y Certificación de  Productos Aeronáuticos Tipo I, II Y III",
        Convocatoria: convocatorias[8]._id,
      },
      {
        descr: "Impulso a la Industria Aeronáutica",
        Convocatoria: convocatorias[8]._id,
      },
      {
        descr: "Diseño, Desarrollo y Certificación de Simuladores",
        Convocatoria: convocatorias[8]._id,
      },
      {
        descr: "Gestión, Sistemas Logísticos e Investigación de Operaciones",
        Convocatoria: convocatorias[8]._id,
      },
      { descr: "Medicina Aeronáutica", Convocatoria: convocatorias[8]._id },
      { descr: "Seguridad Operacional", Convocatoria: convocatorias[8]._id },
      {
        descr:
          "Diseño, Desarrollo y Certificación de  Productos Aeronáuticos Tipo I, II Y III",
        Convocatoria: convocatorias[9]._id,
      },
      {
        descr: "Impulso a la Industria Aeronáutica",
        Convocatoria: convocatorias[9]._id,
      },
      {
        descr: "Diseño, Desarrollo y Certificación de Simuladores",
        Convocatoria: convocatorias[9]._id,
      },
      {
        descr: "Gestión, Sistemas Logísticos e Investigación de Operaciones",
        Convocatoria: convocatorias[9]._id,
      },
      { descr: "Medicina Aeronáutica", Convocatoria: convocatorias[9]._id },
      { descr: "Seguridad Operacional", Convocatoria: convocatorias[9]._id },
      {
        descr:
          "Diseño, Desarrollo y Certificación de  Productos Aeronáuticos Tipo I, II Y III",
        Convocatoria: convocatorias[10]._id,
      },
      {
        descr: "Impulso a la Industria Aeronáutica",
        Convocatoria: convocatorias[10]._id,
      },
      {
        descr: "Diseño, Desarrollo y Certificación de Simuladores",
        Convocatoria: convocatorias[10]._id,
      },
      {
        descr: "Gestión, Sistemas Logísticos e Investigación de Operaciones",
        Convocatoria: convocatorias[10]._id,
      },
      { descr: "Medicina Aeronáutica", Convocatoria: convocatorias[10]._id },
      { descr: "Seguridad Operacional", Convocatoria: convocatorias[10]._id },
      {
        descr:
          "Diseño, Desarrollo y Certificación de  Productos Aeronáuticos Tipo I, II Y III",
        Convocatoria: convocatorias[11]._id,
      },
      {
        descr: "Impulso a la Industria Aeronáutica",
        Convocatoria: convocatorias[11]._id,
      },
      {
        descr: "Diseño, Desarrollo y Certificación de Simuladores",
        Convocatoria: convocatorias[11]._id,
      },
      {
        descr: "Gestión, Sistemas Logísticos e Investigación de Operaciones",
        Convocatoria: convocatorias[11]._id,
      },
      { descr: "Medicina Aeronáutica", Convocatoria: convocatorias[11]._id },
      { descr: "Seguridad Operacional", Convocatoria: convocatorias[11]._id },
      {
        descr:
          "Diseño, Desarrollo y Certificación de  Productos Aeronáuticos Tipo I, II Y III",
        Convocatoria: convocatorias[12]._id,
      },
      {
        descr: "Impulso a la Industria Aeronáutica",
        Convocatoria: convocatorias[12]._id,
      },
      {
        descr: "Diseño, Desarrollo y Certificación de Simuladores",
        Convocatoria: convocatorias[12]._id,
      },
      {
        descr: "Gestión, Sistemas Logísticos e Investigación de Operaciones",
        Convocatoria: convocatorias[12]._id,
      },
      { descr: "Medicina Aeronáutica", Convocatoria: convocatorias[12]._id },
      { descr: "Seguridad Operacional", Convocatoria: convocatorias[12]._id },
    ];

    await InvLine.insertMany(tiposdeinvestigacionData);

    console.log("Lista de lineas de investigacion seeded successfully");
  } catch (error) {
    console.error("Error seeding Lista de lineas de investigacion:", error);
  } finally {
    disconnectDatabase();
  }
}

seedLineasDeInvestigacion();
