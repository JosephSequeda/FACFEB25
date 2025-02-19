const { connectDatabase, disconnectDatabase } = require("../utils/db.js");
const ProductType = require("../src/models/product-types.js");
const Convocatoria = require("../src/models/convocatoria");

async function seedProductos() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    // Obtener las convocatorias creadas
    const convocatorias = await Convocatoria.find();

    const productosData = [
      {
        descr:
          "Productos Resultado de Actividades de Generación de Nuevo Conocimiento",
        Convocatoria: convocatorias[0]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Desarrollo Tecnológico e Innovación",
        Convocatoria: convocatorias[0]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Apropiación Social del Conocimiento",
        Convocatoria: convocatorias[0]._id,
      },
      {
        descr:
          "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
        Convocatoria: convocatorias[0]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Generación de Nuevo Conocimiento",
        Convocatoria: convocatorias[1]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Desarrollo Tecnológico e Innovación",
        Convocatoria: convocatorias[1]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Apropiación Social del Conocimiento",
        Convocatoria: convocatorias[1]._id,
      },
      {
        descr:
          "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
        Convocatoria: convocatorias[1]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Generación de Nuevo Conocimiento",
        Convocatoria: convocatorias[2]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Desarrollo Tecnológico e Innovación",
        Convocatoria: convocatorias[2]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Apropiación Social del Conocimiento",
        Convocatoria: convocatorias[2]._id,
      },
      {
        descr:
          "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
        Convocatoria: convocatorias[2]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Generación de Nuevo Conocimiento",
        Convocatoria: convocatorias[3]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Desarrollo Tecnológico e Innovación",
        Convocatoria: convocatorias[3]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Apropiación Social del Conocimiento",
        Convocatoria: convocatorias[3]._id,
      },
      {
        descr:
          "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
        Convocatoria: convocatorias[3]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Generación de Nuevo Conocimiento",
        Convocatoria: convocatorias[4]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Desarrollo Tecnológico e Innovación",
        Convocatoria: convocatorias[4]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Apropiación Social del Conocimiento",
        Convocatoria: convocatorias[4]._id,
      },
      {
        descr:
          "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
        Convocatoria: convocatorias[4]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Generación de Nuevo Conocimiento",
        Convocatoria: convocatorias[5]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Desarrollo Tecnológico e Innovación",
        Convocatoria: convocatorias[5]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Apropiación Social del Conocimiento",
        Convocatoria: convocatorias[5]._id,
      },
      {
        descr:
          "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
        Convocatoria: convocatorias[5]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Generación de Nuevo Conocimiento",
        Convocatoria: convocatorias[6]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Desarrollo Tecnológico e Innovación",
        Convocatoria: convocatorias[6]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Apropiación Social del Conocimiento",
        Convocatoria: convocatorias[6]._id,
      },
      {
        descr:
          "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
        Convocatoria: convocatorias[6]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Generación de Nuevo Conocimiento",
        Convocatoria: convocatorias[7]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Desarrollo Tecnológico e Innovación",
        Convocatoria: convocatorias[7]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Apropiación Social del Conocimiento",
        Convocatoria: convocatorias[7]._id,
      },
      {
        descr:
          "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
        Convocatoria: convocatorias[7]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Generación de Nuevo Conocimiento",
        Convocatoria: convocatorias[8]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Desarrollo Tecnológico e Innovación",
        Convocatoria: convocatorias[8]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Apropiación Social del Conocimiento",
        Convocatoria: convocatorias[8]._id,
      },
      {
        descr:
          "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
        Convocatoria: convocatorias[8]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Generación de Nuevo Conocimiento",
        Convocatoria: convocatorias[9]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Desarrollo Tecnológico e Innovación",
        Convocatoria: convocatorias[9]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Apropiación Social del Conocimiento",
        Convocatoria: convocatorias[9]._id,
      },
      {
        descr:
          "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
        Convocatoria: convocatorias[9]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Generación de Nuevo Conocimiento",
        Convocatoria: convocatorias[10]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Desarrollo Tecnológico e Innovación",
        Convocatoria: convocatorias[10]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Apropiación Social del Conocimiento",
        Convocatoria: convocatorias[10]._id,
      },
      {
        descr:
          "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
        Convocatoria: convocatorias[10]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Generación de Nuevo Conocimiento",
        Convocatoria: convocatorias[11]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Desarrollo Tecnológico e Innovación",
        Convocatoria: convocatorias[11]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Apropiación Social del Conocimiento",
        Convocatoria: convocatorias[11]._id,
      },
      {
        descr:
          "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
        Convocatoria: convocatorias[11]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Generación de Nuevo Conocimiento",
        Convocatoria: convocatorias[12]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Desarrollo Tecnológico e Innovación",
        Convocatoria: convocatorias[12]._id,
      },
      {
        descr:
          "Productos Resultado de Actividades de Apropiación Social del Conocimiento",
        Convocatoria: convocatorias[12]._id,
      },
      {
        descr:
          "Productos de Actividades Relacionadas con la Formación de Recurso Humano para la CTeI",
        Convocatoria: convocatorias[12]._id,
      },
    ];

    await ProductType.insertMany(productosData);

    console.log("Productos seeded successfully");
  } catch (error) {
    console.error("Error seeding Productos:", error);
  } finally {
    disconnectDatabase();
  }
}

seedProductos();
