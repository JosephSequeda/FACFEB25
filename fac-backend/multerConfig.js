const multer = require("multer");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads/"); // Definir el directorio donde se guardarán los archivos.
  },
  filename: function (req, file, cb) {
    cb(null, new Date().toISOString().replace(/:/g, "-") + file.originalname); // Dar un nombre único al archivo.
  },
});

const fileFilter = (req, file, cb) => {
  // Rechazar un archivo
  if (file.mimetype === "image/jpeg" || file.mimetype === "image/png") {
    cb(null, true);
  } else {
    cb(null, false);
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 1024 * 1024 * 5, // Limitar el tamaño del archivo a 5MB
  },
  fileFilter: fileFilter,
});

module.exports = upload;
