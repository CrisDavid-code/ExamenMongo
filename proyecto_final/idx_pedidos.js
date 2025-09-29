// idx_pedidos.js
db = db.getSiblingDB("qbcdb");

// Índices para filtrar por tiempo y estado
db.pedidos.createIndex({ ts: -1 });
db.pedidos.createIndex({ estado: 1, ts: -1 });

// Si consultas por cliente y tiempo:
db.pedidos.createIndex({ cliente: 1, ts: -1 });

// Si agregas por rango monetario:
db.pedidos.createIndex({ total: -1 });

print("Índices creados en pedidos:");
printjson(db.pedidos.getIndexes());
