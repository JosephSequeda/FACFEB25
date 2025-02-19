"use strict";

const { validationResult } = require("express-validator");
const NecesidadDao = require("../dao/necesidad.dao");

const UnidadDao = require("../../unidad/dao/unidad.dao");
const NecesidadSchema = require("../model/necesidad.model");

/**
 * getAll necesidades
 * @param req
 * @param res
 * @param next
 */
const getAll = async (req, res, next) => {
  //console.log("req: ",req.query);
  let query = req.query;
  let userId = req.user.sub.user._id;
  let role = req.user.sub.user.role;
  let unidad = null;
  if (role.name === "Responsable") {
    unidad = await UnidadDao.findOne({ rResponsable: userId }).exec(); //Busque una unidad que cumpla la condicion de que resp. tenga ese id
  } else if (role.name === "Comandante") {
    unidad = await UnidadDao.findOne({ comandante: userId }).exec(); // . . . comandante
  }
  if (unidad) {
    query = {
      unidad: unidad._id,
    };
  }
  NecesidadDao["getAll"](query)
    .then(async (necesidades) => {
      res.status(200).json({ necesidades: necesidades });
    })
    .catch((err) => {
      res.status(500).json({ message: err });
    });
};

/**
 * create a Necesidad
 * @param req
 * @param res
 * @param next
 */
const create = async (req, res, next) => {
  //Se convierte en un ArrayFunction con Const al inicio para poder usar Async await
  try {
    validationResult(req).throw();

    let necesidad = req.body;
    let objObj = JSON.parse(JSON.stringify(necesidad));
    let userId = req.body.userId;
    const unidad = await UnidadDao.findOne({ rResponsable: userId }).exec(); //Hasta que no se resuelva esta promesa no continua a buscar la necesidad
    const necesidades = await NecesidadDao.find({ unidad: unidad._id }).exec(); //Esto gracias a Async await
    const lastNecesidad = necesidades.reverse()[0];
    const codeUnidad = unidad.name.substr(0, 3).toUpperCase() + "_";
    if (lastNecesidad?.consecutivo) {
      const lastConse = lastNecesidad.consecutivo.replace(codeUnidad, "");
      objObj.consecutivo = `${codeUnidad}${parseInt(lastConse) + 1}`;
    } else {
      objObj.consecutivo = `${codeUnidad}1`;
    }
    objObj.unidad = unidad;
    NecesidadDao["create"](objObj).then(async (_obj) => {
      res.status(201).json({ necesidad: _obj });
    });
  } catch (err) {
    //Si no resuelve alguna de las dos promesas anteriores entra acá
    console.log(err);
    const errorFormatter = ({ msg, param }) => {
      return `The value: ${param} ${msg}`;
    };
    const result = validationResult(req).formatWith(errorFormatter);
    if (!result.isEmpty()) {
      return res.status(422).json({ errors: result.array() });
    }
  }
};

/**
 * Método para eliminar necesidad
 * @param req
 * @param res
 * @param next
 */
function remove(req, res, next) {
  try {
    validationResult(req).throw();

    let { id } = req.body;
    let idObj = JSON.parse(JSON.stringify(id));

    NecesidadDao["remove"](idObj)
      .then(async (necesidad) => {
        if (!necesidad) {
          res.status(404).json({ message: "necesidad not found." });
        } else {
          res.status(200).json({ message: "necesidad deleted." });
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
//--------
/**
 * Método para obtener necesidad por id NO FUE HECHO.
 * @param req
 * @param res
 * @param next
 */
function obtenerNecesidadById(req, res, next) {
  try {
    validationResult(req).throw();

    let id = req.param.id;

    NecesidadDao["getById"](id)
      .then(async (necesidad) => {
        if (!necesidad) {
          res.status(404).json({ message: "Necesidad no encontrada." });
        } else {
          res.status(200).json({ message: "Necesidad modificada." });
        }
      })
      .catch((err) => res.status(500).json({ message: err }));
  } catch (error) {
    const errorFormatter = ({ msg, param }) => {
      return `El valor: ${param} ${msg}`;
    };
    const result = validationResult(req).formatWith(errorFormatter);
    if (!result.isEmpty()) {
      return res.status(422).json({ errors: result.array() });
    }
  }
}

/**
 * Método para actualizar necesidad
 * @param req
 * @param res
 * @param next
 */
function actualizarNecesidad(req, res, next) {
  try {
    validationResult(req).throw();
    let necesidad = req.body;
    let idNecesidad = req.params.id;

    if (!necesidad.name) {
      delete necesidad.name;
    }
    if (!necesidad.descripcion) {
      delete necesidad.descripcion;
    }
    if (!necesidad.programa) {
      delete necesidad.programa;
    }
    if (!necesidad.subprograma) {
      delete necesidad.subprograma;
    }
    if (!necesidad.lineasinv) {
      delete necesidad.lineasinv;
    }
    if (!necesidad.selectedValue) {
      delete necesidad.selectedValue;
    }
    if (!necesidad.porque) {
      delete necesidad.porque;
    }
    if (!necesidad.consecutivo) {
      delete necesidad.consecutivo;
    }

    let necesidadObj = JSON.parse(JSON.stringify(necesidad));

    NecesidadDao["update"](idNecesidad, necesidadObj)
      .then(async (_obj) => {
        if (!_obj) {
          res.status(404).json({ message: "Necesidad not found." });
        } else {
          res.status(200).json({ necesidad: _obj });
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
//-------- FIN JV

module.exports = {
  create,
  getAll,
  remove,
  obtenerNecesidadById,
  actualizarNecesidad,
};
