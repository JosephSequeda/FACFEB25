const mongoose = require('mongoose');

const projectentrySchema = new mongoose.Schema({
  descr: String,
  Convocatoria: { type: mongoose.Schema.Types.ObjectId, ref: 'Convocatoria' }, 
});

const ProjectEntry = mongoose.model('ProjectEntry', projectentrySchema);

module.exports =  ProjectEntry;
