const express = require("express");
const EntidadController = require("../controller/entidad.controller");

const router = express.Router();

router.get("/entidad", EntidadController.getFirst);
router.patch("/entidad", EntidadController.updateFirst);

module.exports = router;
