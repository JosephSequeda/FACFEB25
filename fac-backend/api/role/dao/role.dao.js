'use strict';

const _ = require('lodash');
const RoleSchema = require('../model/role.model');
const mongoose = require("mongoose");

/**
 * getAll Roles
 */

RoleSchema.static('getAll', async (query) => {
    try{
        return await RoleDao.find(query).exec();
    }catch(err){
        throw err;
    }
});

/**
 * getById Role
 */
RoleSchema.static('getById', async (id) => {
    try{
        return await RoleDao.findOne({_id: id}).exec();
    }catch (err){
        throw err;
    }
});


/**
 * create a Role
 */
RoleSchema.static('create', async (role) => {
    if (typeof role !== 'object') {
        throw new TypeError('role is not a valid object.');
    }

    let _role = new RoleDao(role);
    let saved = await  _role.save();
    let __role = await RoleDao.findOne({_id: saved._id})
        .exec();
    return (__role);
});

/**
 * update a Role
 */
RoleSchema.static('update', async (id, role) => {
    if (typeof role !== 'object') {
        throw new TypeError('role is not a valid object.');
    }

    try {
        return await RoleDao.findOneAndUpdate({_id: id}, role, {new: true}).exec();
    }catch (err){
        throw err;
    }
});

/**
 * remove a Role
 */
RoleSchema.static('remove', async (id) =>{
    try{
        return await RoleDao.findOneAndRemove({_id: id}).exec();
    }catch (err){
        throw err;
    }
});

/**
 * get default role
 */
RoleSchema.static('getDefaultRole', async () => {
  try{
    return await RoleDao.findOne({name: 'Investigador'}).exec();
  }catch (err){
    throw err;
  }
});


let RoleDao = mongoose.model('role', RoleSchema);

RoleDao.find({ name: 'Administrador' }, function callback(error, a) {
    if (error) {
        console.error('Error en la consulta:', error);
    }
});



module.exports = RoleDao;


