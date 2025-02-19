const { connectDatabase, disconnectDatabase } = require("../utils/db.js");
const InvCenter = require("../src/models/invcenters.js"); // Asegúrate de que la ubicación sea correcta
const User = require("../src/models/user.js");

async function seedInvCenters() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    const jefes = await User.find();

    const invCentersData = [
      {
        name: "CIAEA",
        jefe: {
          _id: jefes[6]._id,
          profile: {
            names: "Milton",
            surname: "Perea",
          },
        },
      },
      {
        name: "CIAEB",
        jefe: {
          _id: jefes[6]._id,
          profile: {
            names: "Milton",
            surname: "Perea",
          },
        },
      },
      {
        name: "CIAEC",
        jefe: {
          _id: jefes[6]._id,
          profile: {
            names: "Milton",
            surname: "Perea",
          },
        },
      },
      {
        name: "CIAED",
        jefe: {
          _id: jefes[6]._id,
          profile: {
            names: "Milton",
            surname: "Perea",
          },
        },
      },
      {
        name: "CIAEE",
        jefe: {
          _id: jefes[6]._id,
          profile: {
            names: "Milton",
            surname: "Perea",
          },
        },
      },
    ];

    await InvCenter.insertMany(invCentersData);

    console.log("Centros de investigación (invcenters) sembrados exitosamente");
  } catch (error) {
    console.error(
      "Error al sembrar centros de investigación (invcenters):",
      error
    );
  } finally {
    disconnectDatabase();
  }
}

seedInvCenters();
