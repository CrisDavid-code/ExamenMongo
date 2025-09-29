Si resolvemos solo con **ad-hoc**, cada dashboard recalcula rangos de 30 días, cargando la base. Con una **colección basada en consulta** (vista o materializada), centralizamos la lógica, facilitamos caching y reducimos costo por query.  
**Vista dinámica**: cero latencia de datos, costo por lectura.  
**Materializada**: lecturas rápidas y pre-agrupadas, requiere refresco (cron/trigger/app).
