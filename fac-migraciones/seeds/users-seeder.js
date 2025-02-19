// seeds/01-users-seeder.js
const { connectDatabase, disconnectDatabase } = require("../utils/db.js");
const User = require("../src/models/user");
const Role = require("../src/models/role");

async function seedUsers() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    // Obtener los roles creados
    const roles = await Role.find();

    // Verificar si ya existen usuarios
    const existingUsers = await User.find({});

    if (existingUsers.length > 0) {
      console.log('Los usuarios ya existen, no se insertan nuevos registros.');
      return;  // Si ya existen usuarios, no insertamos nuevos
    }

    const userData = [
      {
        isActive: true,
        email: "admin@admin.com",
        password:
          "$2a$10$V5tVN8jSJITIQ5ZXF1AMpOaw3uzkF9kT0DVzlHHckteVpu.8z6C96",
        profile: {
          names: "Joseph",
          surname: "Director",
        },
        role: roles[0]._id,
        identification: 11223344,
        isUser: true,
      },
      {
        isActive: true,
        docType: "Pasaporte",
        email: "investigador@gmail.com",
        identification: 10231233,
        profile: {
          names: "Manuel",
          surname: "Hernandez",
        },
        password:
          "$2a$10$V5tVN8jSJITIQ5ZXF1AMpOaw3uzkF9kT0DVzlHHckteVpu.8z6C96",
        isUser: true,
        role: roles[1]._id,
      },
      {
        isActive: true,
        docType: "Pasaporte",
        email: "evaluador@gmail.com",
        identification: 10331233,
        profile: {
          names: "Andres",
          surname: "Jaimez",
        },
        password:
          "$2a$10$V5tVN8jSJITIQ5ZXF1AMpOaw3uzkF9kT0DVzlHHckteVpu.8z6C96",
        isUser: true,
        role: roles[2]._id,
      },
      {
        isActive: true,
        docType: "Pasaporte",
        email: "comandante@gmail.com",
        identification: 10431233,
        profile: {
          names: "Luis",
          surname: "Litte",
        },
        password:
          "$2a$10$V5tVN8jSJITIQ5ZXF1AMpOaw3uzkF9kT0DVzlHHckteVpu.8z6C96",
        isUser: true,
        role: roles[3]._id,
      },
      {
        isActive: true,
        docType: "Pasaporte",
        email: "subdirector@gmail.com",
        identification: 10531233,
        profile: {
          names: "Jorge",
          surname: "Garcia",
        },
        password:
          "$2a$10$V5tVN8jSJITIQ5ZXF1AMpOaw3uzkF9kT0DVzlHHckteVpu.8z6C96",
        isUser: true,
        role: roles[4]._id,
      },
      {
        isActive: true,
        docType: "Pasaporte",
        email: "director@gmail.com",
        identification: 10663123,
        profile: {
          names: "Nelson",
          surname: "Pabon",
        },
        password:
          "$2a$10$V5tVN8jSJITIQ5ZXF1AMpOaw3uzkF9kT0DVzlHHckteVpu.8z6C96",
        isUser: true,
        role: roles[5]._id,
      },
      {
        isActive: true,
        docType: "Pasaporte",
        email: "jefedecentro@gmail.com",
        identification: 107531233,
        profile: {
          names: "Milton",
          surname: "Perea",
        },
        password:
          "$2a$10$V5tVN8jSJITIQ5ZXF1AMpOaw3uzkF9kT0DVzlHHckteVpu.8z6C96",
        isUser: true,
        role: roles[6]._id,
      },
      {
        isActive: true,
        docType: "Pasaporte",
        email: "responsable@gmail.com",
        identification: 108531233,
        profile: {
          names: "Kevin",
          surname: "Salazar",
        },
        password:
          "$2a$10$V5tVN8jSJITIQ5ZXF1AMpOaw3uzkF9kT0DVzlHHckteVpu.8z6C96",
        isUser: true,
        role: roles[7]._id,
      },
      {
        isActive: true,
        docType: "Pasaporte",
        email: "lauramolina@gmail.com",
        identification: 109233221,
        profile: {
          names: "Laura",
          surname: "Molina",
        },
        password:
          "$2a$10$V5tVN8jSJITIQ5ZXF1AMpOaw3uzkF9kT0DVzlHHckteVpu.8z6C96",
        isUser: true,
        role: roles[1]._id,
      },
      {
        isActive: true,
        docType: "Pasaporte",
        email: "MarlaTorres@gmail.com",
        identification: 119231114,
        profile: {
          names: "Marla",
          surname: "Torres",
        },
        password:
          "$2a$10$V5tVN8jSJITIQ5ZXF1AMpOaw3uzkF9kT0DVzlHHckteVpu.8z6C96",
        isUser: true,
        role: roles[1]._id,
      },
    ];

    await User.insertMany(userData);

    console.log("Users seeded successfully");
  } catch (error) {
    console.error("Error seeding users:", error);
  } finally {
    disconnectDatabase();
  }
}

seedUsers();
