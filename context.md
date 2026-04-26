# context.md

# App Inteligente de Compras

## 1. Contexto General

La App Inteligente de Compras es una aplicación móvil orientada a apoyar a los usuarios en la planeación, ejecución, control y análisis de sus compras cotidianas, especialmente en supermercados, tiendas de cadena, minimercados o cualquier entorno donde el usuario requiera organizar productos, controlar gastos y conservar información histórica de consumo.

El sistema busca resolver la desorganización común asociada a las compras manuales, listas en papel, notas dispersas, falta de control del gasto en tiempo real y ausencia de información confiable sobre precios anteriores, productos comprados y comportamiento de consumo.

La aplicación permite al usuario crear listas de compra, agregar productos, registrar cantidades y precios, marcar estados durante el recorrido de compra, calcular totales en tiempo real, cerrar compras y consultar historiales posteriores.

---

## 2. Objetivo del Producto

Diseñar e implementar una aplicación móvil que permita a los usuarios gestionar sus compras de forma estructurada, simple y basada en datos reales.

El producto debe permitir:

- Crear y administrar listas de compra.
- Registrar productos existentes o nuevos.
- Definir cantidades, precios y estados de compra.
- Visualizar el total acumulado en tiempo real.
- Registrar historial de compras.
- Consultar precios anteriores.
- Gestionar productos alternativos.
- Analizar comportamiento de consumo.
- Facilitar el control del gasto durante la compra.

---

## 3. Problema que Resuelve

Actualmente, muchos usuarios gestionan sus compras usando papel, notas del celular, memoria o aplicaciones genéricas. Esto genera problemas como:

- Listas desorganizadas.
- Falta de control del presupuesto.
- Desconocimiento del total acumulado antes de pagar.
- Pérdida de historial de compras.
- Dificultad para recordar precios anteriores.
- Falta de trazabilidad sobre productos comprados.
- Compras impulsivas o poco conscientes.
- Poca capacidad de comparación entre compras pasadas.

La aplicación centraliza esta información y convierte la lista de compras en una herramienta de control, seguimiento y análisis.

---

## 4. Propuesta de Valor

La aplicación no funciona únicamente como una lista de compras, sino como una herramienta de gestión inteligente del consumo.

Su valor principal está en permitir que el usuario transforme cada compra en información útil para decisiones futuras.

La propuesta de valor se basa en:

- Organización de productos.
- Control del gasto en tiempo real.
- Registro histórico de precios.
- Seguimiento de compras cerradas.
- Facilidad de uso durante la compra.
- Información acumulada para análisis futuro.
- Reducción de incertidumbre al comprar.

---

## 5. Usuarios Objetivo

La aplicación está dirigida a personas que realizan compras de forma recurrente y necesitan mayor control sobre sus gastos y hábitos de consumo.

Usuarios principales:

- Personas que hacen mercado regularmente.
- Usuarios interesados en controlar gastos.
- Personas que usan el celular durante sus compras.
- Familias pequeñas.
- Parejas.
- Personas solteras.
- Usuarios orientados al ahorro.
- Personas que desean tener trazabilidad de sus compras.

---

## 6. Principios de Diseño del Producto

El diseño funcional y técnico debe estar guiado por los siguientes principios:

### Simplicidad

La aplicación debe ser fácil de usar, con flujos claros y pocos pasos para completar acciones frecuentes.

### Velocidad

Durante una compra, el usuario tiene poco tiempo. Registrar, editar o marcar productos debe ser rápido.

### Claridad

La información principal debe ser visible sin esfuerzo: productos pendientes, productos en carrito, productos comprados y total acumulado.

### Uso móvil real

La experiencia debe contemplar uso con una sola mano, pantallas pequeñas, distracciones y posible falta de conectividad.

### Datos útiles

Cada acción del usuario debe alimentar información histórica que pueda ser consultada posteriormente.

### Seguridad

Cada usuario debe acceder únicamente a su propia información.

---

## 7. Stack Tecnológico

### Frontend

La aplicación móvil se desarrollará usando Ionic Framework con Angular y TypeScript.

Tecnologías principales:

- Ionic Framework
- Angular
- TypeScript
- HTML5
- CSS3 / SCSS
- Capacitor

Ionic permite construir una aplicación híbrida para Android e iOS usando una única base de código. Angular provee estructura modular, componentes reutilizables, inyección de dependencias, manejo de rutas y servicios.

Capacitor permite empaquetar la aplicación como app móvil nativa y acceder a funcionalidades del dispositivo cuando sea necesario.

### Backend

El backend se implementa mediante Supabase como plataforma Backend-as-a-Service.

Componentes principales:

- Supabase Auth
- Supabase Database
- PostgreSQL
- Row Level Security
- Supabase REST API
- Supabase Realtime
- Supabase Storage, si se requiere en evoluciones posteriores

Supabase permite administrar autenticación, persistencia, seguridad y exposición de API sin construir un backend tradicional desde cero.

### Base de Datos

La base de datos principal será PostgreSQL.

PostgreSQL se utilizará para modelar las entidades transaccionales e históricas del sistema, garantizando integridad referencial, consistencia de datos y consultas estructuradas.

Características usadas:

- Tablas relacionales.
- Llaves primarias UUID.
- Llaves foráneas.
- Restricciones.
- Índices.
- Timestamps.
- Políticas RLS.
- Funciones SQL cuando aplique.
- Triggers para automatización de datos históricos, si se requiere.

### Persistencia Local

La aplicación debe contar con persistencia local para soportar uso durante la compra.

Opciones técnicas:

- SQLite mediante Capacitor.
- IndexedDB en contexto web híbrido.

La persistencia local permite almacenar listas activas, productos seleccionados, cambios pendientes y operaciones realizadas sin conexión.

### Sincronización

El sistema debe implementar sincronización entre los datos locales y Supabase.

La sincronización debe contemplar:

- Escritura local inmediata.
- Cola de operaciones pendientes.
- Reintentos automáticos.
- Sincronización al recuperar conectividad.
- Resolución básica de conflictos.
- Confirmación de persistencia remota.

### Observabilidad

Para monitoreo de errores y estabilidad se pueden usar:

- Sentry
- Firebase Crashlytics
- Supabase Logs

La observabilidad debe permitir detectar errores de sincronización, fallos de autenticación, excepciones de frontend y problemas de rendimiento.

---

## 8. Arquitectura General

La arquitectura del sistema se basa en una aplicación móvil conectada a servicios administrados en la nube.

### Vista General

```text
Usuario
  |
  v
Aplicación Mobile Ionic + Angular
  |
  |-- Persistencia local
  |-- Servicios de dominio
  |-- Servicios de sincronización
  |
  v
Supabase API
  |
  |-- Supabase Auth
  |-- PostgreSQL
  |-- Row Level Security
  |-- Realtime
  |
  v
Datos del usuario

Capas de Arquitectura

La aplicación se organiza en las siguientes capas:

Capa de presentación.
Capa de aplicación.
Capa de dominio.
Capa de infraestructura.
Capa de persistencia local.
Capa de sincronización.
Capa de backend administrado.
9. Capa de Presentación

La capa de presentación contiene las pantallas, componentes visuales y elementos de interacción del usuario.

Responsabilidades:

Renderizar listas de compra.
Mostrar productos.
Mostrar estados de compra.
Mostrar totales.
Capturar entradas del usuario.
Validar campos básicos.
Gestionar navegación.
Mostrar mensajes de error.
Mostrar estados de carga.
Mostrar estado de sincronización.

Componentes principales:

LoginPage
RegisterPage
HomePage
ShoppingListsPage
ShoppingListDetailPage
ProductSearchPage
ProductCreatePage
ShoppingHistoryPage
ShoppingHistoryDetailPage
SettingsPage

Componentes reutilizables:

ProductItemComponent
ShoppingListCardComponent
TotalSummaryComponent
StatusBadgeComponent
QuantityInputComponent
PriceInputComponent
EmptyStateComponent
SyncStatusComponent
10. Capa de Aplicación

La capa de aplicación orquesta los casos de uso del sistema.

Responsabilidades:

Coordinar acciones entre UI, dominio y persistencia.
Ejecutar casos de uso.
Aplicar validaciones funcionales.
Coordinar sincronización.
Controlar flujos de creación, edición y cierre de listas.

Casos de uso principales:

Crear lista de compra.
Editar lista de compra.
Cerrar lista de compra.
Agregar producto a lista.
Crear producto manual.
Marcar producto como pendiente.
Marcar producto como en carrito.
Marcar producto como comprado.
Registrar precio.
Registrar cantidad.
Calcular total.
Consultar historial.
Consultar precios anteriores.
Sincronizar datos.

Servicios sugeridos:

AuthService
ShoppingListService
ProductService
ListItemService
PriceHistoryService
SyncService
LocalStorageService
AnalyticsService
11. Capa de Dominio

La capa de dominio representa las reglas centrales del negocio.

Entidades principales:

Usuario

Representa una persona autenticada en la aplicación.

Atributos principales:

id
email
nombre
fecha de creación
estado
Producto

Representa un producto que puede ser agregado a una lista.

Atributos principales:

id
user_id
nombre
categoría
unidad de medida
marca
descripción
estado
fecha de creación
Lista de Compra

Representa una compra planeada o ejecutada por el usuario.

Atributos principales:

id
user_id
nombre
fecha
estado
total estimado
total real
fecha de creación
fecha de cierre

Estados posibles:

activa
cerrada
cancelada
Ítem de Lista

Representa un producto agregado a una lista específica.

Atributos principales:

id
shopping_list_id
product_id
nombre manual
cantidad
precio unitario
subtotal
estado
producto alternativo
fecha de creación
fecha de actualización

Estados posibles:

pendiente
en_carrito
comprado
no_disponible
reemplazado
Historial de Precios

Representa el registro histórico de precios de un producto comprado por un usuario.

Atributos principales:

id
user_id
product_id
list_item_id
precio
cantidad
fecha
origen
12. Reglas de Negocio
Listas de Compra
Una lista pertenece a un único usuario.
Una lista puede tener múltiples ítems.
Una lista activa puede ser modificada.
Una lista cerrada conserva su información histórica.
Una lista cerrada no debe modificarse libremente sin una acción explícita.
El total de la lista se calcula a partir de los subtotales de sus ítems.
Productos
Un producto puede ser global o creado por un usuario.
Un producto creado por un usuario debe ser visible únicamente para ese usuario, salvo que se defina una política distinta.
Un producto puede estar asociado a múltiples listas.
Un producto puede tener múltiples registros históricos de precio.
Ítems
Un ítem pertenece a una única lista.
Un ítem puede estar asociado a un producto existente.
Un ítem puede ser manual cuando el producto no existe.
El subtotal se calcula con precio unitario por cantidad.
El estado del ítem refleja su avance en la compra.
Un ítem puede tener un producto alternativo asociado.
Historial
Al cerrar una lista, se deben registrar los precios de los productos comprados.
El historial debe conservar fecha, producto, cantidad y precio.
El historial debe permitir consultar precios anteriores por producto.
13. Módulos Funcionales
13.1 Módulo de Autenticación

Permite el acceso seguro de usuarios a la aplicación.

Funciones:

Registro de usuario.
Inicio de sesión.
Cierre de sesión.
Recuperación de contraseña.
Gestión de sesión.
Validación de usuario autenticado.

Tecnología:

Supabase Auth.

Consideraciones:

El usuario solo puede acceder a sus propios datos.
La sesión debe mantenerse de forma segura en el dispositivo.
Las rutas privadas deben estar protegidas.
13.2 Módulo de Listas de Compra

Permite crear, consultar, modificar y cerrar listas de compra.

Funciones:

Crear nueva lista.
Consultar listas activas.
Consultar listas cerradas.
Editar nombre o fecha de lista.
Calcular total de lista.
Cerrar lista.
Cancelar lista.
Eliminar lista, si aplica.

Datos principales:

nombre
fecha
estado
total
usuario propietario
13.3 Módulo de Productos

Permite gestionar productos disponibles para agregar a las listas.

Funciones:

Buscar producto.
Crear producto manual.
Editar producto creado por usuario.
Consultar productos frecuentes.
Asociar categoría.
Asociar unidad de medida.
Consultar precio anterior.

Datos principales:

nombre
categoría
marca
unidad de medida
usuario propietario
13.4 Módulo de Ítems de Lista

Permite gestionar los productos incluidos en una lista específica.

Funciones:

Agregar producto a lista.
Editar cantidad.
Editar precio.
Cambiar estado.
Eliminar ítem.
Marcar como pendiente.
Marcar como en carrito.
Marcar como comprado.
Marcar como no disponible.
Asociar producto alternativo.

Datos principales:

producto
cantidad
precio unitario
subtotal
estado
13.5 Módulo de Control de Compra en Tiempo Real

Permite acompañar al usuario durante la ejecución de la compra.

Funciones:

Mostrar total acumulado.
Mostrar productos pendientes.
Mostrar productos en carrito.
Mostrar productos comprados.
Actualizar totales dinámicamente.
Mostrar avance de la lista.
Facilitar edición rápida de precio y cantidad.

Indicadores:

total actual
cantidad de productos pendientes
cantidad de productos comprados
porcentaje de avance
productos no disponibles
13.6 Módulo de Historial

Permite consultar compras anteriores y precios registrados.

Funciones:

Consultar listas cerradas.
Consultar detalle de compra histórica.
Consultar precio anterior de un producto.
Consultar frecuencia de compra.
Consultar total histórico por fecha.
Consultar productos comprados anteriormente.

Datos principales:

fecha de compra
productos comprados
cantidades
precios
total de compra
13.7 Módulo de Productos Alternativos

Permite registrar sustituciones cuando un producto no está disponible.

Funciones:

Marcar producto como no disponible.
Asociar producto alternativo.
Registrar precio del alternativo.
Conservar trazabilidad entre producto original y alternativo.
Consultar alternativas usadas anteriormente.

Ejemplo:

Producto original: Leche deslactosada marca A
Producto alternativo: Leche deslactosada marca B

13.8 Módulo de Sincronización

Permite mantener consistencia entre datos locales y remotos.

Funciones:

Guardar operaciones localmente.
Detectar conectividad.
Sincronizar cambios pendientes.
Resolver conflictos simples.
Notificar estado de sincronización.
Reintentar operaciones fallidas.

Estados posibles:

sincronizado
pendiente
sincronizando
error
13.9 Módulo de Configuración

Permite gestionar preferencias del usuario.

Funciones:

Ver información de cuenta.
Cerrar sesión.
Configurar moneda.
Configurar unidades.
Configurar preferencias de visualización.
Gestionar datos locales.
Limpiar caché local, si aplica.
14. Modelo Conceptual de Datos
users
  └── shopping_lists
        └── shopping_list_items
              ├── products
              └── alternative_product

users
  └── products

users
  └── price_history
        ├── products
        └── shopping_list_items
15. Modelo Relacional Propuesto
Tabla: profiles

Representa información extendida del usuario autenticado.

Campos:

id UUID PK
auth_user_id UUID FK
full_name TEXT
email TEXT
created_at TIMESTAMP
updated_at TIMESTAMP
Tabla: products

Representa productos disponibles para el usuario.

Campos:

id UUID PK
user_id UUID FK nullable
name TEXT
category_id UUID FK nullable
brand TEXT nullable
unit TEXT nullable
description TEXT nullable
is_global BOOLEAN
is_active BOOLEAN
created_at TIMESTAMP
updated_at TIMESTAMP
Tabla: product_categories

Representa categorías de productos.

Campos:

id UUID PK
name TEXT
icon TEXT nullable
created_at TIMESTAMP
Tabla: shopping_lists

Representa listas de compra.

Campos:

id UUID PK
user_id UUID FK
name TEXT
shopping_date DATE
status TEXT
estimated_total NUMERIC
real_total NUMERIC
created_at TIMESTAMP
updated_at TIMESTAMP
closed_at TIMESTAMP nullable
Tabla: shopping_list_items

Representa productos dentro de una lista.

Campos:

id UUID PK
shopping_list_id UUID FK
product_id UUID FK nullable
manual_product_name TEXT nullable
quantity NUMERIC
unit_price NUMERIC
subtotal NUMERIC
status TEXT
alternative_product_id UUID FK nullable
notes TEXT nullable
created_at TIMESTAMP
updated_at TIMESTAMP
Tabla: price_history

Representa precios históricos registrados.

Campos:

id UUID PK
user_id UUID FK
product_id UUID FK
shopping_list_id UUID FK
shopping_list_item_id UUID FK
price NUMERIC
quantity NUMERIC
purchase_date DATE
created_at TIMESTAMP
Tabla: sync_queue

Representa operaciones locales pendientes de sincronización.

Campos:

id UUID PK
entity_name TEXT
entity_id UUID
operation_type TEXT
payload JSONB
status TEXT
retry_count INTEGER
created_at TIMESTAMP
updated_at TIMESTAMP
16. Seguridad

La seguridad se basa en autenticación, autorización y aislamiento de datos por usuario.

Autenticación

Gestionada por Supabase Auth.

Métodos posibles:

Email y contraseña.
OAuth con Google.
OAuth con Apple.
Autorización

Gestionada mediante Row Level Security en PostgreSQL.

Reglas generales:

Un usuario solo puede consultar sus listas.
Un usuario solo puede modificar sus productos.
Un usuario solo puede acceder a su historial.
Los productos globales pueden ser leídos por todos.
Los productos privados solo pueden ser leídos por su propietario.
Protección de Datos
Uso de HTTPS.
Tokens seguros.
Políticas RLS.
Validaciones de datos.
Restricciones de base de datos.
Control de sesión.
17. Row Level Security

Políticas recomendadas:

shopping_lists
SELECT: user_id = auth.uid()
INSERT: user_id = auth.uid()
UPDATE: user_id = auth.uid()
DELETE: user_id = auth.uid()
shopping_list_items

El usuario puede acceder a un ítem si la lista asociada le pertenece.

products

El usuario puede consultar productos globales o productos propios.

Condición:

is_global = true OR user_id = auth.uid()
price_history

El usuario solo puede consultar registros donde:

user_id = auth.uid()
18. Flujo Principal de Usuario
1. El usuario inicia sesión.
2. El usuario crea una lista de compra.
3. El usuario agrega productos existentes o manuales.
4. El usuario inicia la compra.
5. El usuario marca productos como en carrito o comprados.
6. El usuario registra precios y cantidades.
7. La app calcula el total acumulado.
8. El usuario cierra la lista.
9. El sistema registra historial de precios.
10. El usuario puede consultar compras anteriores.
19. Estados de una Lista

Una lista puede manejar los siguientes estados:

activa

La lista está en construcción o en uso durante una compra.

cerrada

La compra fue finalizada y los datos quedaron disponibles para historial.

cancelada

La lista fue descartada por el usuario.

20. Estados de un Ítem

Un ítem puede manejar los siguientes estados:

pendiente

Producto agregado, pero aún no gestionado durante la compra.

en_carrito

Producto seleccionado durante la compra, pero aún no confirmado como comprado.

comprado

Producto confirmado como comprado.

no_disponible

Producto no encontrado o no disponible.

reemplazado

Producto sustituido por un producto alternativo.

21. Cálculos del Sistema
Subtotal por ítem
subtotal = cantidad * precio_unitario
Total de lista
total = suma de subtotales de ítems comprados o en carrito
Progreso de lista
progreso = ítems gestionados / total de ítems
Total histórico
total_historico = suma de subtotales de listas cerradas
22. Experiencia de Usuario

La experiencia debe estar optimizada para uso móvil en contexto de compra.

Características deseadas:

Botones grandes.
Pocas acciones por pantalla.
Edición rápida de cantidad y precio.
Visualización clara del total.
Estados visuales por producto.
Búsqueda rápida.
Diseño usable con una mano.
Soporte para baja conectividad.
Confirmaciones no invasivas.
Acceso rápido a lista activa.

Pantallas principales:

Login
Registro
Inicio
Mis listas
Detalle de lista
Agregar producto
Crear producto
Compra activa
Historial
Detalle histórico
Configuración
23. Arquitectura Frontend

Estructura sugerida del proyecto Ionic Angular:

src/
  app/
    core/
      auth/
      guards/
      interceptors/
      services/
      models/
    shared/
      components/
      pipes/
      directives/
      utils/
    features/
      auth/
      shopping-lists/
      products/
      shopping-history/
      settings/
    data/
      repositories/
      local/
      remote/
      sync/
    domain/
      entities/
      use-cases/
      rules/
    app-routing.module.ts
    app.module.ts
core

Contiene servicios transversales.

Ejemplos:

autenticación
guards
interceptores
configuración
manejo global de errores
shared

Contiene componentes reutilizables.

Ejemplos:

botones
badges
inputs
cards
pipes
utilidades
features

Contiene módulos funcionales.

Ejemplos:

listas
productos
historial
autenticación
data

Contiene implementación de acceso a datos.

Ejemplos:

repositorios
clientes Supabase
almacenamiento local
sincronización
domain

Contiene reglas de negocio y entidades.

Ejemplos:

ShoppingList
Product
ListItem
PriceHistory
24. Patrón de Acceso a Datos

Se recomienda usar patrón Repository.

Ejemplo:

ShoppingListPage
  -> ShoppingListService
    -> ShoppingListRepository
      -> LocalStorage / Supabase

Ventajas:

Separación entre UI y persistencia.
Mejor testabilidad.
Posibilidad de cambiar backend sin afectar pantallas.
Manejo centralizado de sincronización.

Repositorios sugeridos:

AuthRepository
ProductRepository
ShoppingListRepository
ListItemRepository
PriceHistoryRepository
SyncRepository
25. Manejo de Estado

El manejo de estado puede implementarse con servicios reactivos usando RxJS.

Estados principales:

usuario autenticado
lista activa
productos cargados
ítems de lista
total actual
estado de sincronización
historial

Se recomienda centralizar el estado de la lista activa para evitar inconsistencias entre pantallas.

26. Sincronización Offline

El sistema debe permitir que el usuario continúe usando la aplicación sin conexión.

Estrategia:

1. El usuario realiza una acción.
2. La acción se guarda localmente.
3. Se agrega operación a sync_queue.
4. La UI se actualiza inmediatamente.
5. Cuando hay conexión, se sincroniza con Supabase.
6. Si la operación es exitosa, se marca como sincronizada.
7. Si falla, se reintenta.

Tipos de operación:

create
update
delete

Entidades sincronizables:

shopping_lists
shopping_list_items
products
price_history
27. Manejo de Errores

Los errores deben clasificarse en:

Errores de validación

Datos incompletos o inválidos.

Ejemplos:

producto sin nombre
cantidad menor o igual a cero
precio inválido
Errores de autenticación

Problemas con sesión o credenciales.

Errores de red

Fallas de conexión o timeout.

Errores de sincronización

Operaciones pendientes que no pudieron enviarse al backend.

Errores del sistema

Excepciones no controladas.

Cada error debe tener un mensaje claro para el usuario y un registro técnico para diagnóstico.

28. Validaciones Funcionales

Validaciones recomendadas:

Una lista debe tener nombre.
Un producto debe tener nombre.
La cantidad debe ser mayor que cero.
El precio no puede ser negativo.
No se debe cerrar una lista vacía.
No se debe registrar historial sin producto o nombre manual.
No se deben mostrar datos de otros usuarios.
No se debe duplicar innecesariamente un producto manual ya existente.
29. Analítica del Producto

Eventos sugeridos:

user_registered
user_logged_in
shopping_list_created
product_added_to_list
product_marked_as_purchased
list_closed
product_price_updated
alternative_product_selected
sync_failed
history_viewed

Métricas funcionales:

cantidad de listas creadas
cantidad de listas cerradas
frecuencia de uso
cantidad promedio de productos por lista
total promedio por compra
productos más comprados
productos más reemplazados
errores de sincronización
30. Escalabilidad

El sistema puede escalar progresivamente con la arquitectura propuesta.

Puntos de escalabilidad:

Supabase permite escalar base de datos y autenticación.
PostgreSQL permite índices, vistas y funciones.
Ionic permite distribución multiplataforma.
La separación por módulos permite crecimiento ordenado.
El patrón Repository permite reemplazar componentes técnicos.

Evoluciones posibles:

Backend propio.
Microservicios.
Motor de recomendaciones.
Comparación de supermercados.
Integraciones con facturación electrónica.
Escaneo de códigos de barras.
Listas compartidas.
Analítica avanzada.
31. Integraciones Futuras

La arquitectura debe permitir futuras integraciones con:

APIs de supermercados.
Lectores de códigos de barras.
OCR para facturas.
Sistemas de promociones.
Pasarelas de pago.
Servicios de notificaciones push.
Herramientas de analítica.
Servicios de inteligencia artificial.
32. Notificaciones

El sistema puede incorporar notificaciones para:

Recordar compras frecuentes.
Alertar sobre listas abiertas.
Sugerir productos recurrentes.
Informar cambios relevantes.
Notificar sincronización pendiente.

Tecnologías posibles:

Firebase Cloud Messaging.
Capacitor Push Notifications.
33. Calidad y Pruebas

Tipos de pruebas recomendadas:

Pruebas unitarias

Validan reglas de negocio y servicios.

Pruebas de integración

Validan comunicación entre repositorios, Supabase y almacenamiento local.

Pruebas funcionales

Validan flujos completos de usuario.

Pruebas de usabilidad

Validan facilidad de uso durante la compra.

Pruebas offline

Validan comportamiento sin conexión y posterior sincronización.

Herramientas posibles:

Jasmine
Karma
Jest
Cypress
Playwright
34. DevOps y Control de Versiones
Control de versiones

Sistema:

Git

Estrategia sugerida:

main
develop
feature/*
release/*
hotfix/*
CI/CD

Herramientas posibles:

GitHub Actions
GitLab CI
Bitbucket Pipelines

Pipeline sugerido:

1. Instalar dependencias.
2. Ejecutar lint.
3. Ejecutar pruebas.
4. Compilar aplicación.
5. Generar build Android/iOS.
6. Publicar artefactos.
35. Entornos

Entornos recomendados:

development

Uso local para desarrollo.

staging

Uso para pruebas funcionales y validación.

production

Uso por usuarios finales.

Cada entorno debe tener:

proyecto Supabase independiente
variables de entorno separadas
políticas de seguridad activas
configuración de monitoreo
36. Variables de Entorno

Variables principales:

SUPABASE_URL=
SUPABASE_ANON_KEY=
APP_ENV=
SENTRY_DSN=

No deben almacenarse credenciales sensibles directamente en el código fuente.

37. Consideraciones de Rendimiento

La aplicación debe optimizar:

carga inicial
búsqueda de productos
renderizado de listas largas
cálculo de totales
escritura local
sincronización incremental

Buenas prácticas:

paginación
lazy loading
índices en base de datos
caché local
carga bajo demanda
reducción de llamadas innecesarias
38. Consideraciones de Accesibilidad

La aplicación debe contemplar:

contraste adecuado
tamaños de fuente legibles
botones táctiles suficientemente grandes
etiquetas claras
navegación simple
mensajes comprensibles
soporte para lectores de pantalla cuando sea posible
39. Convenciones Técnicas
Nombres de tablas

Usar snake_case.

Ejemplos:

shopping_lists
shopping_list_items
price_history
Nombres de clases

Usar PascalCase.

Ejemplos:

ShoppingListService
ProductRepository
Nombres de variables

Usar camelCase.

Ejemplos:

shoppingListId
totalAmount
Estados

Usar valores controlados.

Ejemplo:

active
closed
cancelled
pending
in_cart
purchased
not_available
replaced
40. Resumen Técnico

La App Inteligente de Compras se plantea como una aplicación móvil híbrida construida con Ionic, Angular y TypeScript, conectada a Supabase como backend administrado y PostgreSQL como base de datos relacional.

El sistema está organizado en módulos funcionales que cubren autenticación, listas de compra, productos, ítems, historial, productos alternativos, sincronización y configuración.

La arquitectura prioriza separación de responsabilidades, seguridad por usuario, operación offline, sincronización eventual, trazabilidad histórica y capacidad de evolución.

El producto convierte una lista de compras tradicional en una herramienta de gestión de consumo basada en datos reales, permitiendo al usuario comprar con mayor control, conservar historial y tomar mejores decisiones en compras futuras.