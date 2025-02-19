'use strict';

const ProjectEntrySchema = require('../model/project-entry.model');
const mongoose = require("mongoose");

/**
 * getAll ProjectEntries
 */

ProjectEntrySchema.static('getAll', async (query) => {
    try{
        return await ProjectEntryDao.find(query).populate('Convocatoria').exec();
    }catch(err){
        throw err;
    }
});

/**
 * getById ProjectEntry
 */
ProjectEntrySchema.static('getById', async (id) => {
    try{
        return await ProjectEntryDao.findOne({_id: id}).populate('Convocatoria').exec();
    }catch (err){
        throw err;
    }
});

ProjectEntrySchema.static('getAllId', async (id) => {
    try{
        return await ProjectEntryDao.find({Convocatoria: id}).populate('Convocatoria').exec();
    }catch (err){
        throw err;
    }
});

/**
 * create a ProjectEntry
 */
ProjectEntrySchema.static('create', async (projectEntry) => {
    if (typeof projectEntry !== 'object') {
        throw new EntryError('projectEntry is not a valid object.');
    }

    let _position = new ProjectEntryDao(projectEntry);
    let saved = await  _position.save();
    let __position = await ProjectEntryDao.findOne({_id: saved._id})
        .populate('Convocatoria')
        .exec();
    return (__position);
});

/**
 * update a ProjectEntry
 */
ProjectEntrySchema.static('update', async (id, projectEntry) => {
    if (typeof projectEntry !== 'object') {
        throw new EntryError('projectEntry is not a valid object.');
    }

    try {
        return await ProjectEntryDao.findOneAndUpdate({_id: id}, projectEntry, {new: true})
            .populate('Convocatoria')
            .exec();
    }catch (err){
        throw err;
    }
});

/**
 * remove a ProjectEntry
 */
ProjectEntrySchema.static('remove', async (id) =>{
    try{
        return await ProjectEntryDao.findOneAndRemove({_id: id}).exec();
    }catch (err){
        throw err;
    }
});

let ProjectEntryDao = mongoose.model('projectEntry', ProjectEntrySchema);
module.exports = ProjectEntryDao;