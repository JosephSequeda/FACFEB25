const { execSync } = require("child_process");
const mongoose = require("mongoose");

async function collectionHasData(collectionName) {
  const count = await mongoose.connection.db.collection(collectionName).countDocuments();
  return count > 0;
}

async function runMigrationsAndSeeders() {
  try {
    // Conexión a MongoDB
    await mongoose.connect(process.env.DATABASE_FULL_URL || "mongodb://mongo-db:27017/fac_db_prueba", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    // Ejecutar migraciones
    execSync("npx migrate-mongo up", { stdio: "inherit" });

    // Verificar si la colección 'users' tiene datos
    const hasUsersData = await collectionHasData("users");

    // Ejecutar seeders solo si 'users' está vacía
    if (!hasUsersData) {
      console.log("Ejecutando seeders...");

      execSync("node seeds/roles-seeder.js", { stdio: "inherit" });
      execSync("node seeds/users-seeder.js", { stdio: "inherit" });
      execSync("node seeds/honorarios-seeder.js", { stdio: "inherit" });
      execSync("node seeds/lista-de-centros-de-investigacion.js", { stdio: "inherit" });
      execSync("node seeds/convocatoria-seeder.js", { stdio: "inherit" });
      execSync("node seeds/lista-de-productos.js", { stdio: "inherit" });
      execSync("node seeds/rubros-seeder.js", { stdio: "inherit" });
      execSync("node seeds/lista-lineas-de-investigacion.js", { stdio: "inherit" });
      execSync("node seeds/lista-de-programas-de-investigacion.js", { stdio: "inherit" });
      execSync("node seeds/lista-de-subprogramas-de-investigacion.js", { stdio: "inherit" });
      execSync("node seeds/lista-de-encargados.js", { stdio: "inherit" });
      execSync("node seeds/lista-de-tipos-de-investigacion.js", { stdio: "inherit" });
      execSync("node seeds/lista-de-categorias.js", { stdio: "inherit" });
      execSync("node seeds/lista-de-rol-funcion.js", { stdio: "inherit" });
      execSync("node seeds/proyectos-seeder.js", { stdio: "inherit" });
      execSync("node seeds/entidad-seeder.js", { stdio: "inherit" });

      console.log("Seeders ejecutados correctamente.");
    } else {
      console.log("La colección 'users' ya tiene datos. Saltando la ejecución de los seeders.");
    }

    mongoose.connection.close();
    console.log("Conexión cerrada.");

  } catch (error) {
    console.error("Error ejecutando migraciones y seeders:", error);
  }
}

runMigrationsAndSeeders();
