db = db.getSiblingDB("qbcdb");

db.clientes.aggregate([
  { $project: {
      _id: 0,
      nombre: 1,
      promedioCompras: { $avg: "$compras" }
  }},
  { $sort: { promedioCompras: -1 } }
]).toArray();
