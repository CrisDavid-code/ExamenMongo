db = db.getSiblingDB("qbcdb");

try { db.clientesVIP_mat.drop(); } catch (e) {}

const cur = db.clientes.aggregate([
  { $addFields: { promedio: { $avg: "$compras" } } },
  { $match: { promedio: { $gt: 500 } } },
  { $project: { _id: 0, nombre:1, pais:1, promedio:1 } }
]);

const bulk = [];
while (cur.hasNext()) {
  bulk.push({ insertOne: { document: cur.next() } });
  if (bulk.length === 1000) {
    db.clientesVIP_mat.bulkWrite(bulk);
    bulk.length = 0;
  }
}
if (bulk.length) db.clientesVIP_mat.bulkWrite(bulk);

db.clientesVIP_mat.createIndex({ promedio: -1 });
print("Materializada clientesVIP_mat (docs):", db.clientesVIP_mat.countDocuments());
