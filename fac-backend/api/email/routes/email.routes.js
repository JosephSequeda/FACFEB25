const express = require("express");
const router = express.Router();
const emailController = require("../controller/email.controller");

//Enviar un email de que se ha registrado correctamente pero debe esperar su activacion
router.post("/send-registration-email", emailController.sendConfirmationEmail);

//para cuando se registran tambien enviar al administrador que debe activar x usuario
router.post(
  "/send-activate-user-email",
  emailController.NotifyNewUserToActivateEmail
);

router.post(
  "/send-reset-password-email",
  emailController.sendConfirmationEmail
);

router.post("/send-user-enabled-email", emailController.sendConfirmationEmail);

module.exports = router;
