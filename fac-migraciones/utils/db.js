const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config(); // Carga las variables de entorno desde .env


async function connectDatabase() {
  await mongoose.connect(process.env.DATABASE_FULL_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log('Connected to database');
}

function disconnectDatabase() {
  mongoose.disconnect();
  console.log('Disconnected from database');
}

module.exports = { connectDatabase, disconnectDatabase };
