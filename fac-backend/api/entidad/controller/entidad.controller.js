"use strict";

const EntidadDao = require("../dao/entidad.dao");
const { check, validationResult } = require("express-validator");

/**
 * Método para obtener la primera entidad
 * @param req
 * @param res
 * @param next
 */
function getFirst(req, res, next) {
  EntidadDao.getFirst()
    .then((entidad) => {
      if (!entidad) {
        res.status(404).json({ message: "Entidad no encontrada." });
      } else {
        res.status(200).json({ entidad: entidad });
      }
    })
    .catch((err) => {
      res.status(500).json({ message: err });
    });
}

/**
 * Método para actualizar la primera entidad
 * @param req
 * @param res
 * @param next
 */
function updateFirst(req, res, next) {
  try {
    validationResult(req).throw();

    const data = req.body; // Los datos a actualizar

    EntidadDao.updateFirst(data)
      .then((updatedEntidad) => {
        if (!updatedEntidad) {
          res.status(404).json({ message: "Entidad no encontrada." });
        } else {
          res.status(200).json({ entidad: updatedEntidad });
        }
      })
      .catch((err) => {
        res.status(500).json({ message: err });
      });
  } catch (err) {
    res.status(500).json({ message: err });
  }
}

module.exports = {
  getFirst,
  updateFirst,
};
