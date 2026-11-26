# Propuesta comercial preliminar --- Dr. Pet

**UNYX SOLUTIONS S.A.S. \| Noviembre de 2026**\
**Versión:** 3 — consolidación de equipamiento, alternativas web y Datafast

**Estado:** borrador para revisión interna; no constituye una cotización definitiva.

## 1. Objetivo

Complementar la infraestructura tecnológica de Dr. Pet mediante soluciones modulares que mejoren la atención digital, la comunicación con propietarios de mascotas y la experiencia presencial, conservando VetPraxis como sistema de gestión veterinaria.

## 2. Portafolio de soluciones

### 2.1. Dr. Pet AI --- Asesor virtual con inteligencia artificial

-   Atención automatizada 24/7 de consultas sobre horarios, sucursales, servicios y preguntas frecuentes.
-   Orientación hacia la sucursal más cercana según ubicación proporcionada, horarios y disponibilidad conocida.
-   Orientación inicial ante emergencias y primeros auxilios exclusivamente con protocolos aprobados por Dr. Pet; derivación inmediata cuando corresponda. No sustituye al veterinario ni emite diagnósticos.
-   Derivación a atención humana e integración con canales contratados.
-   Plataforma de administración del conocimiento **incluida**: gestión de sucursales, horarios, servicios, preguntas frecuentes, protocolos y criterios de derivación.
-   Monitoreo de consumo y alertas presupuestarias.

### 2.2. Dr. Pet CRM --- Kommo

-   Centralización de WhatsApp, Instagram, Facebook, TikTok y correo, según conectores, permisos y planes disponibles.
-   Gestión de contactos, conversaciones, responsables y embudos de atención.
-   Automatización de seguimientos, recordatorios y promociones con consentimiento y conforme a las políticas de cada canal.
-   Envío de correos mediante la funcionalidad existente de Kommo, sin partida adicional presupuestada.
-   Recordatorios de citas, vacunas y controles sujetos a disponibilidad de datos; automatización desde VetPraxis pendiente de validación.
-   Integración con el asesor virtual y reportes de atención.

### 2.3. Dr. Pet Web — dos alternativas excluyentes

**A. Landing Page — presencia digital**

- Modernización de drpet.com.ec con imagen profesional, cálida y amigable; diseño adaptable a móviles.
- Información institucional, servicios, especialidades, sucursales, horarios, mapas, promociones y novedades.
- Accesos a WhatsApp y redes sociales; SEO básico, rendimiento y SSL.
- Integración con IA y CRM si se contratan; enlace de agenda VetPraxis si está habilitado.
- Implementación $300; servicio anual anticipado $144 (equivalente a $12/mes).

**B. Dr. Pet Commerce — E-commerce**

- Incluye la presencia digital de la alternativa A.
- Catálogo por categorías y marcas, búsqueda, filtros, fichas, precios, promociones y disponibilidad.
- Carrito, registro de clientes, pedidos, notificaciones, retiro en sucursal o entrega a domicilio según configuración.
- Panel administrativo de productos, inventario web y pedidos; reportes básicos de ventas.
- Botón de pago Datafast, sujeto a certificación y contratación del proveedor.
- Implementación $850; servicio anual anticipado $360 (equivalente a $30/mes), más costos Datafast.
- Sincronización de productos, precios, inventario y ventas con VetPraxis: integración adicional por cotizar, sujeta a API. No incluye facturación electrónica automatizada, carga masiva ni logística avanzada.

Ambas anualidades incluyen hosting, SSL, respaldos, mantenimiento correctivo, seguridad y soporte remoto de funcionalidades existentes. No incluyen nuevos módulos, complementos, rediseños, integraciones ni administración del catálogo por UNYX. Dominio y migraciones especiales por confirmar.

### 2.4. Dr. Pet Smart Lobby --- Gestión de turnos y experiencia audiovisual

-   Registro de llegadas, turnos, pacientes en espera, llamados, asistencia e inasistencia.
-   Asignación de consultorios y actualización de estados de atención.
-   Pantalla de lobby con turnos, avisos y contenido institucional o promocional.
-   Anuncios automáticos por voz mediante tecnología local o del navegador, sin API de voz de pago prevista; sujeto a pruebas de compatibilidad y reproducción automática.
-   Indicadores de tiempos de espera, atención y demanda según datos disponibles.
-   Priorización de emergencias por personal autorizado; visualización de identificadores mínimos para proteger datos personales.
-   Se priorizará aprovechar las funciones existentes de VetPraxis para evitar doble registro.

## 3. Integración con VetPraxis

VetPraxis debe mantenerse como fuente principal de datos clínicos y de agenda. UNYX aportará la capa de atención omnicanal, automatización y experiencia audiovisual. No se presupone acceso a historias clínicas ni se contempla su transferencia al CRM o a la IA.

**Estado de verificación:** en la conversación previa se identificaron funcionalidades de agenda, sala de espera y recordatorios, así como indicios de integraciones externas. No se dispone de documentación técnica oficial de API ni de credenciales de prueba verificadas para este proyecto. Las capacidades concretas y el plan de Dr. Pet deben confirmarse con el proveedor.

Referencias para revisión: [VetPraxis](https://vetpraxis.app/), [funcionalidades](https://vetpraxis.app/funcionalidades/), [integraciones](https://vetpraxis.app/integraciones/), [planes](https://vetpraxis.app/precios/). Enlaces mencionados previamente, no revalidados en esta edición.

  -----------------------------------------------------------------------------------------------------------
  Integración potencial                         Dependencia                           Estado
  --------------------------------------------- ------------------------------------- -----------------------
  Enlace de agenda desde la web                 Portal de reservas habilitado         Por validar

  Consulta de citas y disponibilidad desde IA   API de lectura y autenticación        Por validar

  Agendamiento desde WhatsApp                   API de escritura y reglas de agenda   Por validar

  Sincronización de contactos con Kommo         API, permisos y deduplicación         Por validar

  Recordatorios de citas y vacunas              Datos y eventos autorizados           Por validar

  Confirmación de asistencia                    Actualización de estados vía API      Por validar

  Pantalla y voz de turnos                      Eventos o consulta de estados         Por validar

  Seguimiento posconsulta                       Eventos de finalización               Por validar
  -----------------------------------------------------------------------------------------------------------

La arquitectura propuesta utilizaría n8n como motor de integración, con acceso autorizado, trazabilidad y minimización de datos. Debe evitarse duplicar mensajes o conectar un mismo número de WhatsApp de manera incompatible con VetPraxis y Kommo.

La sincronización de catálogo, precios, existencias y pedidos del E-commerce con VetPraxis también queda pendiente de validar permisos y endpoints; se cotizará por separado.

## 4. Propuesta económica referencial

Valores en USD, **+ IVA**.

| Solución | Implementación única | Mensualidad fija | Anualidad anticipada |
|---|---:|---:|---:|
| Dr. Pet AI (incluye plataforma de conocimiento) | $1.500 | $90 | — |
| Kommo CRM — configuración y automatización | $500 | $30 | — |
| Landing Page | $300 | — | $144 |
| E-commerce (alternativa a Landing) | $850 | — | $360 |
| Smart Lobby — software, escenario B referencial | $650 | $40 | — |
| Smart Lobby — equipamiento e instalación | $2.340 | — | — |
| Integraciones adicionales con VetPraxis | Por cotizar | Según alcance | — |

### Licencias y consumos adicionales

| Concepto | Modalidad |
|---|---|
| Kommo CRM | $30 por usuario/mes |
| OpenAI API | Según consumo efectivo de tokens y modelo |
| WhatsApp Business API | Según consumo efectivo y tarifas aplicables |
| Correos mediante Kommo | Sin costo adicional previsto |
| Generación de voz | Sin costo adicional previsto, sujeto a pruebas |
| Cargos de terceros por integración | Por confirmar |

### Datafast — solo E-commerce

| Concepto | Valor sin IVA |
|---|---:|
| Certificación, pago único | $80 |
| Derecho de conexión anual | $144 |
| Derecho de conexión mensual (alternativa al anual) | $12 |
| Transacción aprobada o negada | $0,20 |

Fuente: captura de cotización Datafast compartida por el usuario. Se presupone modalidad anual, sin duplicar el cargo mensual, y traslado al cliente sin recargo. Confirmar comisiones bancarias, adquirencia, diferidos y demás condiciones.

| Costos web | Landing | E-commerce con Datafast |
|---|---:|---:|
| Implementación y certificación | $300 | $930 |
| Servicio anual UNYX | $144 | $360 |
| Conexión anual Datafast | — | $144 |
| Total fijo primer año | $444 | $1.434 |
| Renovación fija anual | $144 | $504 |

E-commerce: adicionalmente $0,20 por transacción aprobada o negada y otros cargos bancarios por confirmar.

### Comparativa integral — una sucursal Smart Lobby y tres usuarios Kommo

| Concepto | Landing | E-commerce |
|---|---:|---:|
| Implementación software | $2.950 | $3.500 |
| Equipamiento e instalación | $2.340 | $2.340 |
| Certificación Datafast | — | $80 |
| Inversión inicial | $5.290 | $5.920 |
| Anualidad web y conexión Datafast | $144 | $504 |
| Desembolso inicial con anualidad | $5.434 | $6.424 |
| Mensualidad UNYX (AI, CRM, Lobby) | $160 | $160 |
| Licencias Kommo (3) | $90 | $90 |
| Mensualidad fija total | $250 | $250 |
| Total fijo primer año | $8.434 | $9.424 |
| Total fijo anual desde segundo año | $3.144 | $3.504 |

Valores + IVA; sin consumos variables ni cargos adicionales de integración. Sin descuentos comerciales. El escenario B de Smart Lobby es provisional. El desembolso inicial representa el total de partidas iniciales, no necesariamente un único pago.

### Control presupuestario de consumos

Dr. Pet podrá establecer presupuestos independientes para OpenAI y WhatsApp. Se propone alertar al 70% y 90%, y bloquear preventivamente nuevas operaciones facturables controladas por UNYX al alcanzar el límite autorizado. La ampliación requerirá autorización. Se facturará el consumo efectivo, no el presupuesto asignado. El bloqueo requiere control propio, reservas para operaciones simultáneas y conciliación con proveedores; no se garantiza un límite exacto para consumos externos fuera de nuestro control. Se mantendrá una alternativa de atención humana y orientación estática de emergencia cuando sea técnicamente posible.

## 5. Escenarios económicos de Smart Lobby (uso interno)

  --------------------------------------------------------------------------------------------------------
  Escenario                                                       Implementación               Mensualidad
  ---------------------------------------------------- ------------------------- -------------------------
  A. Adecuación de funciones existentes de VetPraxis                \$200--\$350                \$15--\$25

  B. Módulo audiovisual integrado con VetPraxis                     \$500--\$800                \$30--\$50

  C. Plataforma propia de gestión de turnos                     \$1.000--\$1.500                \$50--\$80
  --------------------------------------------------------------------------------------------------------

Estimaciones para una sucursal, sin equipos ni cargos de terceros. El escenario B es preferible si existe acceso autorizado a estados de atención. No presentar estos rangos como compromiso definitivo. La integración adicional fuera del alcance del módulo se cotizará sin duplicar partidas.

### Equipamiento Smart Lobby por sucursal (uso interno)

| Concepto | Cantidad | Costo estimado sin IVA | Precio de venta sugerido sin IVA |
|---|---:|---:|---:|
| Kiosco GP215B – Windows (T10113) | 1 | $1.340 | $1.600 |
| Smart TV 43 pulgadas | 1 | $300 | $385 |
| Parlante activo ambiental | 1 | $100 | $140 |
| Soporte TV, cables y accesorios | 1 | $45 | $65 |
| Instalación y configuración física | 1 | $100 | $150 |
| **Total** | | **$1.885** | **$2.340** |

Precio de venta con IVA referencial del 15%: **$2.691,00**. Kiosco: precio de proveedor según captura, $1.541 IVA incluido ($1.340 base). TV y parlante: costos definidos para revisión interna por el usuario. Precios de venta sugeridos; demás costos no confirmados. Excedente estimado $455 sin IVA (margen 19,44% sobre venta).

El kiosco permitirá registro de llegada, selección de servicio y emisión de turno digital o impreso si dispone de impresora compatible. Confirmar ficha técnica, licencia Windows, impresora y SDK/controladores, garantía, conectividad y disponibilidad. Validar reproducción automática de voz, salida de audio y compatibilidad del televisor; si requiere reproductor externo o mini PC, se cotizará aparte. No incluye adecuaciones eléctricas o de red, papel térmico ni reposición de equipos. La integración con VetPraxis requiere validación previa.

Ejemplo escenario B: software $650 de implementación y $40 mensuales, equipamiento $2.340; total Smart Lobby $2.990 inicial + IVA y $40 mensuales + IVA. Escenario ilustrativo, no definitivo. Para sucursales adicionales se sugieren $150 de habilitación y $25 mensuales, más equipamiento por sucursal; sujeto a alcance.

## 6. Servicio mensual y condiciones propuestas

La mensualidad fija de AI, CRM y Smart Lobby incluye hosting de soluciones contratadas, monitoreo, respaldos, mantenimiento correctivo, actualizaciones de seguridad y soporte remoto dentro del alcance acordado. Nuevas funcionalidades, equipos, visitas presenciales y ampliaciones se cotizan aparte.

Los servicios web se cobran anualmente por adelantado; Datafast se presupuesta con conexión anual. No se incluyen nuevos complementos ni desarrollo adicional.

Condiciones sugeridas, pendientes de aprobación: 30% de anticipo, 30% en entrega para validación y 40% en puesta en producción; mensualidad desde activación; permanencia inicial de 12 meses para paquete integral; propiedad de datos de Dr. Pet y licencia de uso del software UNYX según contrato. Definir SLA, horas de soporte, exportación de datos y condiciones de salida.

## 7. Lista de revisión antes de emitir la propuesta

-   [ ] Confirmar alcance y precio del asesor IA (\$1.500 / \$90).
-   [ ] Confirmar alcance y precio de Kommo (\$500 / \$30), número de usuarios y condiciones de licencia de \$30 por usuario.
-   [ ] Confirmar alternativas web ($300 / $144 anuales o $850 / $360 anuales), dominio y contenidos.
-   [ ] Confirmar certificación, conexión, comisiones y condiciones Datafast; alcance del catálogo, pedidos y entrega.
-   [ ] Validar conectores de TikTok y demás canales, número de WhatsApp y coexistencia con VetPraxis.
-   [ ] Confirmar plan contratado de VetPraxis, módulos activos, API, webhooks, permisos, entorno de pruebas y cargos.
-   [ ] Definir sucursales, consultorios, flujo de atención y equipamiento disponible.
-   [ ] Confirmar cotizaciones de kiosco, TV, parlante, accesorios, garantía y compatibilidad de impresión y audio.
-   [ ] Seleccionar escenario Smart Lobby y fijar precio definitivo.
-   [ ] Definir presupuestos de IA y WhatsApp, mecanismo de bloqueo y reportes.
-   [ ] Validar protocolos veterinarios, privacidad, consentimiento y responsables de datos.
-   [ ] Validar costos internos, margen, soporte, plazos y condiciones contractuales.
-   [ ] Decidir si se ofrece descuento por contratación integral una vez cerrado el alcance.

**Nota de revisión:** los precios son referenciales; no se ha fijado un paquete integral definitivo. Las tarifas Datafast y el precio del kiosco proceden de las capturas compartidas; no se han verificado independientemente las capacidades técnicas de VetPraxis ni otras tarifas externas. Los presupuestos de IA y WhatsApp no forman parte de la mensualidad fija.
