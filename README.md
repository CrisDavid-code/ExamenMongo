# Examen – Colecciones Basadas en Consultas (MongoDB + Docker)

## 📌 Descripción
Este repositorio contiene el examen práctico de **Bases de Datos 2 (Septiembre 2025)**.  
Se implementaron colecciones basadas en consultas en **MongoDB** dentro de un contenedor Docker, incluyendo teoría, consultas básicas, colecciones dinámicas/materializadas y un caso integrador.

---

## 📂 Estructura del proyecto
```
docker/          → archivo docker-compose.yml
teoria/          → respuestas teóricas en Markdown
queries/         → consultas en archivos .js
colecciones/     → definiciones de colecciones basadas en consultas
proyecto_final/  → caso integrador (índices + vista últimos 30 días)
README.md        → instrucciones de ejecución
```

---

## ▶️ Ejecución del entorno

1. Levantar los contenedores:
```powershell
cd docker
docker compose up -d
docker ps
```

2. Conectarse al contenedor de MongoDB:
```powershell
docker exec -it mongo_qbc mongosh qbcdb
```

---

## 📖 Parte I – Teoría
Respuestas en `teoria/parte_I.md`:
- a) Qué es una colección basada en consultas.
- b) Diferencias entre consulta ad-hoc, vista materializada y colección dinámica.
- c) Ventajas y desventajas.

---

## 📝 Parte II – Consultas básicas
Scripts en `queries/`:
- `seed_clientes.js` → inserta 20 clientes de ejemplo.
- `q_mexico_mayores25.js` → clientes de México con edad > 25.
- `q_nombre_promedioCompras.js` → nombre + promedio de compras.

---

## 📊 Parte III – Colecciones basadas en consultas
Scripts en `colecciones/`:
- `view_clientesVIP.js` → vista dinámica de clientes VIP (promedio > 500).
- `view_pedidosActivos.js` → pedidos con estado pendiente o enviado.
- `mat_clientesVIP_refresh.js` → job de refresco de clientes VIP materializados.

---

## 🚀 Parte IV – Caso integrador
Scripts en `proyecto_final/`:
- `idx_pedidos.js` → creación de índices para búsquedas.
- `view_pedidos_ultimos30d.js` → vista de pedidos últimos 30 días.

---

## 🎥 Video de demostración
El video incluye:
- Explicación teórica.
- Levantamiento de contenedores.
- Ejecución de queries.
- Creación de colecciones basadas en consultas.
- Caso integrador.

🔗 [Ver Video](https://universidaddavincid-my.sharepoint.com/:v:/g/personal/202301199_estudiante_udv_edu_gt/EQS2aRXpKxFIu2Cql2yRkPYBH7aGxA9-71m9HqD2F5BMQg?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJPbmVEcml2ZUZvckJ1c2luZXNzIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXciLCJyZWZlcnJhbFZpZXciOiJNeUZpbGVzTGlua0NvcHkifX0&e=l8L4cV)

---

## ✅ Notas
- Todos los scripts usan `db = db.getSiblingDB("qbcdb");`.
- Para ejecutarlos en `mongosh`:
```javascript
load("/scripts/queries/seed_clientes.js");
load("/scripts/queries/q_mexico_mayores25.js");
load("/scripts/queries/q_nombre_promedioCompras.js");

load("/scripts/colecciones/view_clientesVIP.js");
load("/scripts/colecciones/view_pedidosActivos.js");
load("/scripts/colecciones/mat_clientesVIP_refresh.js");

load("/scripts/proyecto_final/idx_pedidos.js");
load("/scripts/proyecto_final/view_pedidos_ultimos30d.js");
```
