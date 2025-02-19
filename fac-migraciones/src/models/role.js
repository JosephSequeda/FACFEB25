const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema({
    name: { type: String, unique: true},
    description: String,
    permissions: [String]
});

const Role = mongoose.model('Role', roleSchema);

module.exports = Role;