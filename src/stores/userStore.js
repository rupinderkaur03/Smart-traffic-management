const { v4: uuidv4 } = require('uuid');
const users = [];
function create({ name, email, password }) { const user = { id: uuidv4(), name, email, password }; users.push(user); return user; }
function findByEmail(email) { return users.find(u => u.email === email); }
function findById(id) { return users.find(u => u.id === id); }
module.exports = { create, findByEmail, findById };
