db = db.getSiblingDB("qbcdb");

const desde = new Date(Date.now() - 1000*60*60*24*30);

try { db.runCommand({ drop: "pedidosUltimos30d" }); } catch(e) {}

db.createView(
  "pedidosUltimos30d",
  "pedidos",
  [
    { $match: { ts: { $gte: desde } } },
    { $project: { _id:1, ts:1, estado:1, total:1, cliente:1 } }
  ]
);

print("Vista creada: pedidosUltimos30d");
