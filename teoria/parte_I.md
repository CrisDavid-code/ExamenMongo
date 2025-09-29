## a) ¿Qué es una colección basada en consultas y cómo se diferencia de una colección estática?

Es una colección definida por una consulta. En MongoDB se implementa como vista (dinámica) o como colección materializada (persistida/actualizada por jobs). La estática guarda documentos insertados “tal cual” por la app; la basada en consultas deriva sus documentos de otras colecciones.

## b) Ad-hoc vs vista materializada vs colección dinámica

- **Ad-hoc**: consulta puntual, no se guarda la definición; recalcula cada vez.
- **Vista dinámica (view)**: definición persistida de la consulta; se recalcula al leer; no ocupa espacio extra (salvo índices sobre origen).
- **Vista/colección materializada**: resultado persistido; lectura rápida; requiere proceso de refresh.

## c) Ventajas y desventajas
**Ventajas**: performance (materializadas), reutilización, seguridad (proyecciones), consistencia en lógica.  
**Desventajas**: costo de refresco, riesgo de desalineación, mayor complejidad operativa, límites de las views (no escribibles).
