//CONEXIÓN A LOCAL
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const MONGO_DB = process.env.DATABASE_FULL_URL;

console.log("se conecto correctamente ha la db " + process.env.DATABASE_NAME);

mongoose
  .connect(MONGO_DB, {
    useNewUrlParser: true,
    useUnifiedTopology: true, // Agrega esta opción para usar el nuevo motor de descubrimiento y monitoreo
    useCreateIndex: true,
    useFindAndModify: true,
  })
  .then(() => console.log("Base de datos online"))
  .catch((err) => {
    console.error(`Falla la conexión a la base de datos online. ${err}`);
  });
