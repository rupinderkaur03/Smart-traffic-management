const { v4: uuidv4 } = require('uuid');
let items = [];
function getAll() { return items; }
function getById(id) { return items.find(i => i.id === id); }
function create(data) { const item = { id: uuidv4(), ...data, createdAt: new Date().toISOString() }; items.push(item); return item; }
function update(id, data) { const idx = items.findIndex(i => i.id === id); if (idx === -1) return null; items[idx] = { ...items[idx], ...data, updatedAt: new Date().toISOString() }; return items[idx]; }
function remove(id) { const before = items.length; items = items.filter(i => i.id !== id); return items.length < before; }
module.exports = { getAll, getById, create, update, remove };
