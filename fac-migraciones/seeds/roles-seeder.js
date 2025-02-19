// seeds/roles-seeder.js
const Role = require("../src/models/role.js");
const { connectDatabase, disconnectDatabase } = require("../utils/db.js");

async function seedRoles() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    // Verificar si ya existen roles
    const existingRoles = await Role.find({});

    if (existingRoles.length > 0) {
      console.log('Los roles ya existen, no se insertan nuevos registros.');
      return;  // Si ya existen, no insertamos nuevos roles
    }

    const roleData = [
      {
        name: "Administrador",
        description: "",
        permissions: [
          "view.dashboard",
          "view.mi-perfil",
          "view.manage-users",
          "view.manage-convenios",
          "view.manage-instructivos",
          "view.manage-honorarios",
          "view.manage-centros-investigacion",
          "view.manage-unidades",
          "view.manage-firmas",
          "view.manage-finalizar-proyectos",
        ],
      },
      {
        name: "Investigador",
        description: "",
        permissions: [
          "view.dashboard",
          "view.mi-perfil",
          "view.formular-convenios",
          "view.manage-instructivos",
          "view.manage-proyectos",
          "view.manage-seguimientos",
          "view.manage-firmas",
          "view.manage-finalizar-proyectos",
          "view.manage-bienes",
        ],
      },
      {
        name: "Evaluador",
        description: "",
        permissions: [
          "view.dashboard",
          "view.mi-perfil",
          "view.manage-instructivos",
          "view.manage-evaluacion",
          "view.manage-firmas",
          "view.manage-finalizar-proyectos",
        ],
      },
      {
        name: "Comandante",
        description: "",
        permissions: [
          "view.dashboard",
          "view.mi-perfil",
          "view.formular-convenios",
          "view.manage-instructivos",
          "view.manage-proyectos",
          "view.manage-seguimientos",
          "view.manage-firmas",
          "view.manage-finalizar-proyectos",
          "view.manage-bienes",
          "view.necesidades",
        ],
      },
      {
        name: "Sub-Director",
        description: "",
        permissions: [
          "view.dashboard",
          "view.mi-perfil",
          "view.manage-propiedad-i",
          "view.manage-premiar-inv",
          "view.manage-premios",
        ],
      },
      {
        name: "Director",
        description: "",
        permissions: [
          "view.dashboard",
          "view.mi-perfil",
          "view.manage-proyectos",
          "view.formular-convenios",
          "view.manage-evaluacion",
          "view.manage-instructivos",
          "view.manage-seguimientos",
          "view.manage-firmas",
          "view.manage-finalizar-proyectos",
          "view.manage-bienes",
        ],
      },
      {
        name: "Jefe De Centro",
        description: "",
        permissions: [
          "view.dashboard",
          "view.mi-perfil",
          "view.manage-proyectos",
          "view.formular-convenios",
          "view.manage-evaluacion",
          "view.manage-instructivos",
          "view.manage-seguimientos",
          "view.manage-firmas",
          "view.manage-finalizar-proyectos",
          "view.manage-bienes",
        ],
      },
      {
        name: "Responsable",
        description: "",
        permissions: [
          "view.dashboard",
          "view.mi-perfil",
          "view.manage-necesidades",
          "view.manage-firmas",
          "view.manage-finalizar-proyectos",
          "view.manage-bienes",
        ],
      },
    ];

    await Role.insertMany(roleData);

    console.log("Roles seeded successfully");
  } catch (error) {
    console.error("Error seeding roles:", error);
  } finally {
    disconnectDatabase();
  }
}

seedRoles();
