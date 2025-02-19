const dotenv = require('dotenv');
dotenv.config();

const config = {
  mongodb: {
    url: process.env.DATABASE_URL, // Aquí se usa la variable de entorno
    databaseName: process.env.DATABASE_NAME, // Aquí también
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  },
  migrationsDir: "migrations",
  changelogCollectionName: "changelog",
  migrationFileExtension: ".js",
  useFileHash: false,
  moduleSystem: 'commonjs',
};

module.exports = config;