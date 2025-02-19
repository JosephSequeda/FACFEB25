"use strict";

const { validationResult } = require("express-validator");
const BienesDao = require("../dao/bienes-servicios.dao");

/**
 * create
 * @param req
 * @param res
 * @param next
 */
function create(req, res, next) {
  try {
    validationResult(req).throw();
    let objeto_bienes = req.body;
    let objObj = JSON.parse(JSON.stringify(objeto_bienes));

    //console.log(objObj); //BORRAR

    BienesDao["create"](objObj).then(async (_obj) => {
      res.status(201).json({ bien_servicio: _obj });
    });
  } catch (err) {
    const errorFormatter = ({ msg, param }) => {
      return `The value: ${param} ${msg}`;
    };
    const result = validationResult(req).formatWith(errorFormatter);
    if (!result.isEmpty()) {
      return res.status(422).json({ errors: result.array() });
    }
  }
}

/**
 * getAll
 * @param req
 * @param res
 * @param next
 */
function getAll(req, res, next) {
  let query = req.query;
  BienesDao["getAll"](query)
    .then(async (elementos) => {
      res.status(200).json(elementos);
    })
    .catch((err) => {
      res.status(500).json({ message: err });
    });
}

/**
 * Método para eliminar
 * @param req
 * @param res
 * @param next
 */
function remove(req, res, next) {
  try {
    validationResult(req).throw();

    let { id } = req.body;
    let idObj = JSON.parse(JSON.stringify(id));

    BienesDao["remove"](idObj)
      .then(async (finalizarpr) => {
        if (!finalizarpr) {
          res.status(404).json({ message: "finalizarpr no encontrado." });
        } else {
          res.status(200).json({ message: "finalizarpr eliminado." });
        }
      })
      .catch((err) => res.status(500).json({ message: err }));
  } catch (err) {
    const errorFormatter = ({ msg, param }) => {
      return `The value: ${param} ${msg}`;
    };
    const result = validationResult(req).formatWith(errorFormatter);
    if (!result.isEmpty()) {
      return res.status(422).json({ errors: result.array() });
    }
  }
}

/**
 * Método para traer por id
 * @param req
 * @param res
 * @param next
 */
function getById(req, res, next) {
  try {
    validationResult(req).throw();

    let finalizarPr = req.params.id;

    BienesDao["getById"](finalizarPr)
      .then(async (FinalizarPr) => {
        if (!FinalizarPr) {
          res.status(404).json({ message: "FinalizarPr not found." });
        } else {
          res.status(200).json(FinalizarPr);
        }
      })
      .catch((err) => {
        res.status(500).json({ message: err });
      });
  } catch (err) {
    const errorFormatter = ({ msg, param }) => {
      return `The value: ${param} ${msg}`;
    };
    const result = validationResult(req).formatWith(errorFormatter);
    if (!result.isEmpty()) {
      return res.status(422).json({ errors: result.array() });
    }
  }
}

/**
 * Método para traer bienes por ID de proyecto.
 * @param req
 * @param res
 * @param next
 */
function getByProyecto(req, res, next) {
  try {
    validationResult(req).throw();

    let proyectoId = req.params.id;

    BienesDao["getByProyecto"](proyectoId)
      .then(async (BienesList) => {
        if (!BienesList || BienesList.length === 0) {
          res
            .status(404)
            .json({
              message:
                "No se encontraron bienes para el proyecto especificado.",
            });
        } else {
          res.status(200).json(BienesList);
        }
      })
      .catch((err) => {
        res
          .status(500)
          .json({ message: err.message || "Error interno del servidor." });
      });
  } catch (err) {
    const errorFormatter = ({ msg, param }) => {
      return `El valor: ${param} ${msg}`;
    };
    const result = validationResult(req).formatWith(errorFormatter);
    if (!result.isEmpty()) {
      return res.status(422).json({ errors: result.array() });
    }
  }
}

module.exports = {
  create,
  getAll,
  remove,
  getById,
  getByProyecto,
};
