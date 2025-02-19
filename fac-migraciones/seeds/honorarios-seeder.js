// seeds/honorarios-seeder.js
const Honorario = require("../src/models/honorario");
const { connectDatabase, disconnectDatabase } = require("../utils/db.js");

async function seedHonorarios() {
  try {
    // Conectar a la base de datos
    await connectDatabase();

    const honorarioData = [
      {
        honorarioId: 1,
        formacion: "Doctorado con más de 48 meses de experiencia",
        experiencia: "48 meses o más",
        topeMaximo: 19397520,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 2,
        formacion: "Doctorado con 37 a 48 meses de experiencia",
        experiencia: "37 a 48 meses",
        topeMaximo: 18548400,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 3,
        formacion: "Doctorado con 37 a 48 meses de experiencia",
        experiencia: "34 a 36 meses ",
        topeMaximo: 18548400,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 4,
        formacion: "Maestria con más de 49 meses de experiencia",
        experiencia: "49 meses o más",
        topeMaximo: 15138000,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 5,
        formacion: "Maestria con 37 a 48 meses de experiencia",
        experiencia: "37 a 48 meses",
        topeMaximo: 13514000,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 6,
        formacion: "Maestria con 23 a 36 meses de experiencia",
        experiencia: "23 a 36 meses",
        topeMaximo: 12574400,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 7,
        formacion: "Especialización con más de 37 meses de experiencia",
        experiencia: "37 meses o más",
        topeMaximo: 12319200,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 8,
        formacion: "Especialización con 23 a 36 meses de experiencia",
        experiencia: "23 a 36 meses",
        topeMaximo: 10660400,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 9,
        formacion: "Especialización con 13 a 23 meses de experiencia",
        experiencia: "13 a 23 meses",
        topeMaximo: 8015600,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 10,
        formacion: "Especialización con 1 a 12 meses de experiencia",
        experiencia: "1 a 12 meses",
        topeMaximo: 6461200,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 11,
        formacion: "Profesional con más de 23 meses de experiencia",
        experiencia: "23 meses o más",
        topeMaximo: 5834800,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 12,
        formacion: "Profesional con 13 a 23 meses de experiencia",
        experiencia: "13 a 23 meses",
        topeMaximo: 5243200,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 13,
        formacion: "Profesional con 0 a 12 meses de experiencia",
        experiencia: "0 a 12 meses",
        topeMaximo: 4292000,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 14,
        formacion: "Técnico o Tecnológico con más de 13 meses de experiencia",
        experiencia: "13 meses o más",
        topeMaximo: 3932400,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 15,
        formacion: "Técnico o Tecnológico con 0 a 12 meses de experiencia",
        experiencia: "0 a 12 meses",
        topeMaximo: 3584400,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 16,
        formacion: "Bachiller con más de 25 meses de experiencia",
        experiencia: "25 meses o más",
        topeMaximo: 2424400,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 17,
        formacion: "Bachiller con 13 a 24 meses de experiencia",
        experiencia: "13 a 24 meses",
        topeMaximo: 2296800,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
      {
        honorarioId: 18,
        formacion: "Bachiller con 0 a 12 meses de experiencia",
        experiencia: "0 a 12 meses",
        topeMaximo: 1763200,
        slm: [
          {
            year: 2023,
            smv: 1160000,
          },
        ],
      },
    ];

    await Honorario.insertMany(honorarioData);

    console.log("Honorarios seeded successfully");
  } catch (error) {
    console.error("Error seeding Honorarios:", error);
  } finally {
    disconnectDatabase();
  }
}

seedHonorarios();
