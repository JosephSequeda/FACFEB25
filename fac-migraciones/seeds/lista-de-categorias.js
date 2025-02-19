const { connectDatabase, disconnectDatabase } = require("../utils/db.js");
const GroupCategory = require("../src/models/groupcategories.js");
const Convocatoria = require("../src/models/convocatoria");

async function seedCategorias() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    // Obtener las convocatorias creadas
    const convocatorias = await Convocatoria.find();

    // Para los por Default y ya depende el usuario final dejarlos o no,
    // LISTADO DE LINEAS DE INVESTIGACION TAMBIEN
    // LISTADO TIPOS DE..., DE PROGRAMAS Y SUBPROGRAMAS DE INVESTIGACION TAMBIEN
    // listado de categorias y listado de ROL funcion

    const categoriasData = [
      { descr: "A", Convocatoria: convocatorias[0]._id },
      { descr: "B", Convocatoria: convocatorias[0]._id },
      { descr: "C", Convocatoria: convocatorias[0]._id },
      { descr: "D", Convocatoria: convocatorias[0]._id },
      { descr: "E", Convocatoria: convocatorias[0]._id },
      { descr: "F", Convocatoria: convocatorias[0]._id },
      { descr: "A", Convocatoria: convocatorias[1]._id },
      { descr: "B", Convocatoria: convocatorias[1]._id },
      { descr: "C", Convocatoria: convocatorias[1]._id },
      { descr: "D", Convocatoria: convocatorias[1]._id },
      { descr: "E", Convocatoria: convocatorias[1]._id },
      { descr: "F", Convocatoria: convocatorias[1]._id },
      { descr: "A", Convocatoria: convocatorias[2]._id },
      { descr: "B", Convocatoria: convocatorias[2]._id },
      { descr: "C", Convocatoria: convocatorias[2]._id },
      { descr: "D", Convocatoria: convocatorias[2]._id },
      { descr: "E", Convocatoria: convocatorias[2]._id },
      { descr: "F", Convocatoria: convocatorias[2]._id },
      { descr: "A", Convocatoria: convocatorias[3]._id },
      { descr: "B", Convocatoria: convocatorias[3]._id },
      { descr: "C", Convocatoria: convocatorias[3]._id },
      { descr: "D", Convocatoria: convocatorias[3]._id },
      { descr: "E", Convocatoria: convocatorias[3]._id },
      { descr: "F", Convocatoria: convocatorias[3]._id },
      { descr: "A", Convocatoria: convocatorias[4]._id },
      { descr: "B", Convocatoria: convocatorias[4]._id },
      { descr: "C", Convocatoria: convocatorias[4]._id },
      { descr: "D", Convocatoria: convocatorias[4]._id },
      { descr: "E", Convocatoria: convocatorias[4]._id },
      { descr: "F", Convocatoria: convocatorias[4]._id },
      { descr: "A", Convocatoria: convocatorias[5]._id },
      { descr: "B", Convocatoria: convocatorias[5]._id },
      { descr: "C", Convocatoria: convocatorias[5]._id },
      { descr: "D", Convocatoria: convocatorias[5]._id },
      { descr: "E", Convocatoria: convocatorias[5]._id },
      { descr: "F", Convocatoria: convocatorias[5]._id },
      { descr: "A", Convocatoria: convocatorias[6]._id },
      { descr: "B", Convocatoria: convocatorias[6]._id },
      { descr: "C", Convocatoria: convocatorias[6]._id },
      { descr: "D", Convocatoria: convocatorias[6]._id },
      { descr: "E", Convocatoria: convocatorias[6]._id },
      { descr: "F", Convocatoria: convocatorias[6]._id },
      { descr: "A", Convocatoria: convocatorias[7]._id },
      { descr: "B", Convocatoria: convocatorias[7]._id },
      { descr: "C", Convocatoria: convocatorias[7]._id },
      { descr: "D", Convocatoria: convocatorias[7]._id },
      { descr: "E", Convocatoria: convocatorias[7]._id },
      { descr: "F", Convocatoria: convocatorias[7]._id },
      { descr: "A", Convocatoria: convocatorias[8]._id },
      { descr: "B", Convocatoria: convocatorias[8]._id },
      { descr: "C", Convocatoria: convocatorias[8]._id },
      { descr: "D", Convocatoria: convocatorias[8]._id },
      { descr: "E", Convocatoria: convocatorias[8]._id },
      { descr: "F", Convocatoria: convocatorias[8]._id },
      { descr: "A", Convocatoria: convocatorias[9]._id },
      { descr: "B", Convocatoria: convocatorias[9]._id },
      { descr: "C", Convocatoria: convocatorias[9]._id },
      { descr: "D", Convocatoria: convocatorias[9]._id },
      { descr: "E", Convocatoria: convocatorias[9]._id },
      { descr: "F", Convocatoria: convocatorias[9]._id },
      { descr: "A", Convocatoria: convocatorias[10]._id },
      { descr: "B", Convocatoria: convocatorias[10]._id },
      { descr: "C", Convocatoria: convocatorias[10]._id },
      { descr: "D", Convocatoria: convocatorias[10]._id },
      { descr: "E", Convocatoria: convocatorias[10]._id },
      { descr: "F", Convocatoria: convocatorias[10]._id },
      { descr: "A", Convocatoria: convocatorias[11]._id },
      { descr: "B", Convocatoria: convocatorias[11]._id },
      { descr: "C", Convocatoria: convocatorias[11]._id },
      { descr: "D", Convocatoria: convocatorias[11]._id },
      { descr: "E", Convocatoria: convocatorias[11]._id },
      { descr: "F", Convocatoria: convocatorias[11]._id },
      { descr: "A", Convocatoria: convocatorias[12]._id },
      { descr: "B", Convocatoria: convocatorias[12]._id },
      { descr: "C", Convocatoria: convocatorias[12]._id },
      { descr: "D", Convocatoria: convocatorias[12]._id },
      { descr: "E", Convocatoria: convocatorias[12]._id },
      { descr: "F", Convocatoria: convocatorias[12]._id },
    ];

    await GroupCategory.insertMany(categoriasData);

    console.log("Categorias seeded successfully");
  } catch (error) {
    console.error("Error seeding Categorias:", error);
  } finally {
    disconnectDatabase();
  }
}

seedCategorias();
