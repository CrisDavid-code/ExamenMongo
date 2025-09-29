db = db.getSiblingDB("qbcdb");

try { db.runCommand({ drop: "clientesVIP" }); } catch (e) {}

db.createView(
  "clientesVIP",
  "clientes",
  [
    { $addFields: { promedio: { $avg: "$compras" } } },
    { $match: { promedio: { $gt: 500 } } },
    { $project: { _id: 0, nombre:1, pais:1, promedio:1 } }
  ]
);

print("Vista creada: clientesVIP");
