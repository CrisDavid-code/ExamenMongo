db = db.getSiblingDB("qbcdb");

db.clientes.find(
  { pais: "México", edad: { $gt: 25 } }
).pretty();
