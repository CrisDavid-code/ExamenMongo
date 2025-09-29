db = db.getSiblingDB("qbcdb");

try { db.runCommand({ drop: "pedidosActivos" }); } catch (e) {}

db.createView(
  "pedidosActivos",
  "pedidos",
  [
    { $match: { estado: { $in: ["pendiente", "enviado"] } } }
  ]
);

print("Vista creada: pedidosActivos");
