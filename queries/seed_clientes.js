db = db.getSiblingDB("qbcdb");

try { db.clientes.drop(); } catch (e) {}

const docs = [
  { nombre:"Ana",  edad:28, pais:"México",     compras:[120,340,560] },
  { nombre:"Luis", edad:35, pais:"México",     compras:[800,120,90]  },
  { nombre:"Mara", edad:22, pais:"Chile",      compras:[50,70]       },
  { nombre:"Ivan", edad:29, pais:"México",     compras:[600,700,900] },
  { nombre:"Sofi", edad:41, pais:"Perú",       compras:[1000]        },
  { nombre:"Pau",  edad:27, pais:"México",     compras:[200,220,180] },
  { nombre:"Leo",  edad:33, pais:"Argentina",  compras:[300,450]     },
  { nombre:"Nora", edad:26, pais:"México",     compras:[510,520]     },
  { nombre:"Omar", edad:24, pais:"México",     compras:[120,140]     },
  { nombre:"Ilse", edad:30, pais:"Colombia",   compras:[700,300]     },
  { nombre:"Dani", edad:38, pais:"México",     compras:[400,410,390] },
  { nombre:"Vero", edad:31, pais:"México",     compras:[900,950]     },
  { nombre:"Tere", edad:25, pais:"Chile",      compras:[80,120]      },
  { nombre:"Erik", edad:29, pais:"México",     compras:[510,490]     },
  { nombre:"Alex", edad:45, pais:"Perú",       compras:[150,180,200] },
  { nombre:"Gina", edad:28, pais:"México",     compras:[520,600]     },
  { nombre:"Raul", edad:21, pais:"México",     compras:[60,80]       },
  { nombre:"Lia",  edad:36, pais:"México",     compras:[700,710,720] },
  { nombre:"Rob",  edad:32, pais:"Argentina",  compras:[200,300,400] },
  { nombre:"Ema",  edad:27, pais:"México",     compras:[530]         },
];

db.clientes.insertMany(docs);
db.clientes.createIndex({ pais: 1, edad: 1 });
db.clientes.createIndex({ nombre: 1 });

print("Insertados:", db.clientes.countDocuments());
