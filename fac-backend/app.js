const createError = require("http-errors");
const upload = require("./multerConfig");
const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const cors = require("cors");
const apiBaseUrl = "/api";
const entidad = require("./api/entidad/routes/entidad.routes");
const instructivo = require("./api/instructivo/routes/instructivo.routes");
const authRoutes = require("./api/auth/routes/auth.routes");
const userRoutes = require("./api/user/routes/user.routes");
const roleRoutes = require("./api/role/routes/role.routes");
const positionRoutes = require("./api/position/routes/position.routes");
const projectRoutes = require("./api/project/routes/project.routes");
const groupRoutes = require("./api/group/routes/group.routes");
const invTeamPersonRoutes = require("./api/inv-team-person/routes/inv-team-person.routes");
const invTeamPersonPositionRoutes = require("./api/inv-team-person-position/routes/inv-team-person-position.routes");
const expectedProductRoutes = require("./api/expected-product/routes/expected-product.routes");
const projectTypeRoutes = require("./api/product-type/routes/product-type.routes");
const projectEntryRoutes = require("./api/project-entry/routes/project-entry.routes");
const invProgramRoutes = require("./api/inv-program/routes/inv-program.routes");
const invLineRoutes = require("./api/inv-line/routes/inv-line.routes");
const invSubProgramRoutes = require("./api/inv-sub-program/routes/inv-sub-program.routes");
const invEndorserRoutes = require("./api/inv-endorser/routes/inv-endorser.routes");
const invTypeRoutes = require("./api/inv-type/routes/inv-type.routes");
const groupCategoryRoutes = require("./api/group-category/routes/group-category.routes");
const followingRoutes = require("./api/following/routes/following.routes");
const invCenterRoutes = require("./api/inv-center/routes/inv-center.routes");
const useConvocatoria = require("./api/convocatoria/routes/convocatoria.routes");
const useHonorario = require("./api/honorario/routes/honorario.routes");
const proyecIns = require("./api/ProyectIns/routes/instructivo.routes");
const cronograma = require("./api/Cronograma/routes/cronograma.routes");
const firma = require("./api/firma/routes/firma.routes");
const unidadRoutes = require("./api/unidad/routes/unidad.routes");
const necesidadRoutes = require("./api/necesidad/routes/necesidad.routes");
const propiedadintRoutes = require("./api/propiedad-intelectual/routes/propiedadint.routes"); //Propiedadintelectual
const notificacionRoutes = require("./api/notificacion/routes/notificacion.routes"); //NOTIFICACIONES
const finalizarprRoutes = require("./api/finalizar-proyecto/routes/finalizar-proyecto.routes"); //FinalizaPr Routes
const premiosInvestigadoresRoutes = require("./api/premios-investigadores/routes/premios-investigadores.routes"); //Premios al inv. Routes
const premiosOtorgados = require("./api/premios-otorgados/routes/premios-otorgados.routes"); //premios otorgados a los investigadores
const bienes = require("./api/bienes-servicios/routes/bienes-servicios.routes");
const emailRoutes = require("./api/email/routes/email.routes");

const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const app = express();

app.use(bodyParser.json({ limit: "50mb" }));
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));

app.use(
  express.urlencoded({
    extended: true,
    limit: "50mb",
  })
);

app.use(cors());

const MONGO_DB = process.env.DATABASE_FULL_URL;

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

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "dist/")));
app.use("/", express.static(path.join(__dirname, "dist/")));
app.use(express.static(path.join(__dirname, "/api/instructivoPDF")));
app.use(express.static(path.join(__dirname, "/api/ProyectIns/PDF")));
app.use("/public", express.static("public"));
app.use(bodyParser.urlencoded({ extended: true, limit: "50mb" }));
app.use(bodyParser.json({ limit: "50mb" }));

app.use(apiBaseUrl, entidad);
app.use(apiBaseUrl, useHonorario);
app.use(apiBaseUrl, proyecIns);
app.use(apiBaseUrl, cronograma);
app.use(apiBaseUrl, useConvocatoria);
app.use(apiBaseUrl, instructivo);
app.use(apiBaseUrl, authRoutes);
app.use(apiBaseUrl, userRoutes);
app.use(apiBaseUrl, roleRoutes);
app.use(apiBaseUrl, positionRoutes);
app.use(apiBaseUrl, projectRoutes);
app.use(apiBaseUrl, groupRoutes);
app.use(apiBaseUrl, invTeamPersonRoutes);
app.use(apiBaseUrl, invTeamPersonPositionRoutes);
app.use(apiBaseUrl, expectedProductRoutes);
app.use(apiBaseUrl, projectTypeRoutes);
app.use(apiBaseUrl, projectEntryRoutes);
app.use(apiBaseUrl, necesidadRoutes);
app.use(apiBaseUrl, propiedadintRoutes); //PROPIEDAD INTELECTUAL
app.use(apiBaseUrl, notificacionRoutes); //NOTIFICACIONES
app.use(apiBaseUrl, finalizarprRoutes); //Finalizar Proyectos
app.use(apiBaseUrl, premiosInvestigadoresRoutes); //premios al inv.
app.use(apiBaseUrl, premiosOtorgados); //Premios otorgados a los investigadores
app.use(apiBaseUrl, bienes); //BienesyServiciosPDFs
app.use(apiBaseUrl, invProgramRoutes);
app.use(apiBaseUrl, invLineRoutes);
app.use(apiBaseUrl, invSubProgramRoutes);
app.use(apiBaseUrl, invEndorserRoutes);
app.use(apiBaseUrl, invTypeRoutes);
app.use(apiBaseUrl, groupCategoryRoutes);
app.use(apiBaseUrl, followingRoutes);
app.use(apiBaseUrl, invCenterRoutes);
app.use(apiBaseUrl, unidadRoutes);
app.use(apiBaseUrl, firma);
app.use("/email", emailRoutes);

// Servir imágenes desde la carpeta uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.sendStatus(err.status);
});
module.exports = app;
