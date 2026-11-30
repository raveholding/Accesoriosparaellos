# Accesorios para Ellos · Demo Sistema VB

Demo de bazar de moda (accesorios + ropa de temporada, hombre y mujer) para un cliente que vende por TikTok. Archivo único `index.html` (HTML5/PWA, datos en el navegador). Panel: `#acceso` — ADMIN 1234 · Supervisor 1111 · Mostrador 0000. Tienda pública: `#menu`.

Base: demo Urban (SVBUrbanDemo). Cambios:
- Marca: logo del traje, paleta negro/blanco con acento dorado oscuro.
- 13 modelos nuevos con ilustración propia: gorras (béisbol, trucker, gorro de lana), relojes (clásico, digital, mujer), anillos (sello, fino; talles 14–22), cadena, pulsera, lentes (aviador, retro) y billetera. Categorías nuevas: Gorras, Relojes, Anillos y joyas, Lentes.
- «Visto en TikTok»: tira de 8 videos de ejemplo con código (TK-201…); el código se busca en el buscador de la tienda.
- Cupón de bienvenida `TIKTOK10` (10 % en el primer pedido), visible en la tienda con botón Copiar.
- Promos: 2x1 en gorras, −15 % con 3 productos, look completo −10 %.
- Mayorista del rubro: presentaciones Pack x6 / Curva x12 / Bulto x48 y precio por mayor según importe (desde $ 150.000 −15 %, desde $ 300.000 −25 %), en el mostrador y en el carrito de la tienda.

- Menú público rediseñado como app de compra: encabezado compacto con buscador y carrito, banner deslizable (novedades, cupón, mayorista), categorías con ícono, «Más vendidos», favoritos (corazón), calificaciones de ejemplo, ficha con colores/talles/beneficios y botones «Agregar al carrito» / «Comprar ahora», carrito con miniaturas y barra inferior (Inicio, Categorías, Favoritos, Carrito, WhatsApp). Paleta: verde petróleo #14302C, arena #F6F4EF, oro #B8924A.

Armado: `./build.sh` parte de la demo Urban original y aplica `fuentes/patch_ur.py` + `fuentes/patch_ape.py`.

Límites: todo dato es de ejemplo (videos, vistas, precios, stock); las ilustraciones no son fotos (se cargan en Productos → Fotos y video); WhatsApp, pagos, envíos y facturación son simulados. Pruebas en Chromium; no se probó en Safari ni en celulares físicos.

Desarrollado por VINCULAR BUSINESS · (387) 4484132 · vincularbusiness@gmail.com


## Tema del panel y del acceso del equipo
El panel (`#acceso` y todas las pantallas) usa el mismo lenguaje visual que el menú público: verde petróleo `#14302C`, arena `#F6F4EF`, oro `#B8924A`, tarjetas blancas redondeadas y tipografía Jost. Estilos en `fuentes/ap_panel.css` (se inyecta con `patch_ape.py`, que además reemplaza los negros/grises fijos por la paleta). Incluye modo oscuro en petróleo profundo.


## Actualización de caja y club/fidelización (Sistema VB V26.59, 2026-11-09)
Se tomó el código fuente único actualizado (Almacén RAVE, prompt `SISTEMA_VB_26F.md` hasta V26.59) y se aplicaron **sólo caja y club/fidelización**:
- **Caja y cobro:** importe recibido obligatorio en efectivo (debajo del total, botón «Justo», F12 deja el cursor ahí); Fiado y Cuenta corriente separados con vencimiento; cortes X numerados y corte Z correlativo; apertura de cajón; recargos/descuentos por medio de pago (ejemplo apagado); pantalla del cliente; aviso de número de caja ocupado; el cursor vuelve a «Buscar artículo».
- **Club y fidelización:** niveles Bronce/Plata/Oro, cumpleaños automático, monedero digital y gift cards, Día de Cuenta Comercio (cashback), ruleta/trivia, tarjeta digital del cliente a pantalla completa (`#mitarjeta`) que se actualiza sola, WhatsApp al cliente con su saldo desde la ficha, datos para facturar del cliente.
- **Fuera de esta actualización:** presupuestos y mermas (no figuran en el menú ni en Vender) y el Centro Inteligente (no se compila).
- WhatsApp de ejemplo de la tienda: (387) 4484132 (Vincular Business). Base local nueva `svb-accesorios-demo-v3`.

Cómo se arma: `AlmacenRAVE/fuente/build.py demo` sin Centro Inteligente → `fuentes/build_newlook.py` → `./build.sh` (patch_ur.py + patch_ape.py).
Pruebas: panel 159/159, tienda 28/28; del sistema base `xz1`, `ck1`, `wa1`, `fc1`, `fo1`, `fx1` y `mt1` pasan salvo diferencias de datos del rubro (promos y nivel Oro de las clientas de ejemplo, menú propio).


## Actualización completa al Sistema VB V26.65 y datos reales del local (2026-11-10)
- Base: código fuente único actualizado (Almacén RAVE, `SISTEMA_VB_26F.md`, V26.65), con las mismas funciones que la demo raveV2: caja (importe recibido obligatorio, Fiado/CC, cortes X/Z, cajón, pantalla del cliente), Club (niveles, cumpleaños, monedero, gift cards, ruleta/trivia, tarjeta digital), presupuestos, devoluciones parciales y mermas, atención al cliente (conversaciones), Recursos Humanos, buscador universal Ctrl + K, avisos en la barra que se actualizan solos y F1 → Vender. Además, lo propio del comercio: tienda tipo app, TikTok, cupón TIKTOK10, mayorista por importe, promos de accesorios.
- Sin ropa: el catálogo es de gorras, relojes, cadenas, anillos y pulseras, lentes de sol, billeteras/cintos/carteras y calzado. Sin probador de looks ni talleres de confección.
- Datos reales: Caseros 1036, Salta · lunes a sábados de 10 a 14 y de 17 a 22 · todos los medios de pago · envíos por cadetería y por Correo Argentino a todo el país · WhatsApp +54 9 387 474-7135 · Instagram @accesorios_para_ellos. Precios, stock y clientes siguen siendo de ejemplo.
- Dirección pública: https://vincularbusiness.github.io/accesorios-para-ellos-vb/ · base local `svb-accesorios-demo-v4`.
- Pruebas: panel 168/168, tienda 28/28; del sistema base pasan caja, Fiado/CC, WhatsApp al cliente, facturación, cursor de Vender y atención al cliente (las diferencias restantes son de datos del rubro o también fallan en la base).

- **Barra lateral y visual del sistema base (V26.61–V26.65):** botón «Vender POS» (F1) arriba y secciones plegables **Operación comercial · Logística e inventario · Clientes y Club · Equipo · Menú y web · Sistema**, con pestañas de «Gestión de caja» y «Club», ayuda por pantalla, tablero del turno de caja, buscador universal Ctrl + K y avisos que se actualizan solos. Los módulos de Accesorios para Ellos quedan dentro de esas secciones: Tablero del negocio y Ventas por canal (Resumen); Todas las ventas, Pedidos online y envíos, Cobros y medios de pago (Operación comercial); Variantes y ubicaciones, Fotos y video, Envíos y tarifas, Andreani, Correo Argentino (Logística e inventario); Cliente 360 y promos, Mensajes, Campañas, Ruleta (Clientes y Club); Tienda online, Diseño de la tienda, TikTok, Instagram y Facebook, WhatsApp, Google Shopping, ChatGPT Ads, Pinterest, Marketplaces (Menú y web); Aplicaciones (Sistema). El menú estilo Tienda Nube anterior se retiró.
- Pruebas: panel 184/184 (cada pantalla, sin errores de JavaScript, con su entrada marcada en la barra y las 6 secciones), tienda 28/28; del sistema base `ux1` (barra, pestañas, avisos, F1) y `crm2` pasan, salvo que el color de marca se adapta al modo oscuro.
- **Sin PedidosYa:** el comercio reparte por cadetería propia y Correo Argentino; la pantalla, el aviso, la exportación y la integración de PedidosYa no se muestran, y el Resumen muestra «Pedidos online por enviar».
- **Menú del celular:** ya no queda trabado abierto (fondo que lo cierra al tocar afuera, botón «Cerrar menú», Esc, y el logo lleva al Resumen y cierra el menú aunque ya estés ahí).
- **Acceso oculto al panel (2026-11-11):** doble clic (computadora) o doble toque (celular) sobre el logo o el nombre de la tienda lleva al acceso del equipo (`#acceso`). Un solo toque no hace nada.
- **Configuración guiada (2026-11-11, `fuentes/ap_config.js`):** una sección a la vez con menú lateral agrupado (Negocio · Caja y cobros · Ventas y precios · Asistentes e IA · Demo y datos), «Paso N de M» con Anterior/Siguiente, barra fija «Cambios sin guardar» (Guardar / Descartar, punto dorado en la sección con cambios), buscador que muestra todas las coincidencias, recuerda la última sección y transición suave (respeta «reducir movimiento»). En el celular los accesos quedan arriba en una fila. Se monta sobre el navegador de secciones del sistema base: cada sección guarda igual que antes. El chip seleccionado ahora es legible en todas las pantallas.


## Actualización a Sistema VB V26.70 (2026-11-13)
- **Base nueva (V26.66–V26.70):** Atención al cliente con **Centro de canales** (chat web cifrado, WhatsApp, Instagram, Messenger, Telegram, correo, TikTok, teléfono y local en una sola bandeja; conectar con un clic), **reparto y despacho** (bandeja única, hojas de ruta, copiloto del repartidor, rol Repartidor PIN 3333), **Seguridad y portero**, sello del Club con el celular del cliente (NFC/QR), Configuración por grupos del sistema (reemplaza la capa propia `ap_config.js`), tema Claro · Oscuro · Sistema.
- **App instalable (PWA):** junto al `index.html` van `app.webmanifest` (app del sistema, equipo), `club.webmanifest` (app del cliente: abre en la tienda `#menu`), `sw.js` e íconos `app-*.png` con el logo del comercio (los genera `fuentes/pwa.py` desde `build.sh`). En la tienda: botón **«Descargar la app»** (ícono arriba y tarjeta «Llevá la tienda en tu celular»); en Android/Chrome abre el instalador, en iPhone muestra los pasos, dentro de Instagram/TikTok/WhatsApp explica cómo abrirla en el navegador; ya instalada, no aparece. En el acceso del equipo y en la barra del panel: «Instalar app» (sistema). Sólo funciona publicado (https), no abriendo el archivo local.
- **Ingreso con Google:** el real necesita la nube del comercio (Supabase + Google Cloud). En esta demo sin nube, el acceso muestra «Ingresar con Google» con la explicación y entra con el usuario de prueba, y Configuración → Equipo y seguridad muestra la tarjeta con los pasos (`fuentes/ap_google.js`). Con la nube conectada manda el botón y el asistente reales.
- Contrastes corregidos para la paleta (selector de tema, grupo activo de Configuración, avatar, pestañas).
- Pruebas: panel 184/184, tienda 28/28; del sistema base pasan atención al cliente (crm1, crm2), reparto (rep1 44/44), caja, Fiado/CC, WhatsApp y facturación; app1, rep2 y acc1 también fallan en la base sin servidor/nube.


## Actualización a Sistema VB V27.45 · sistema ordenado y frente de tienda nuevo (2026-11-29)
- **Base nueva (AlmacenRAVE V27.33–V27.45)** armada con `QA=1 POS3=1` (y sin Centro Inteligente): botones grandes «¿Qué querés hacer?» en el Resumen (suma *Pedidos online* y *Tienda online*), barra inferior del celular clara, Vender más visual (más vendidos, tarjetas con foto, ticket fijo).
- **Barra lateral profesional y sin duplicados** (`fuentes/ur_menu.js`): las 9 secciones del sistema (Resumen · Ventas y caja · Pedidos y reparto · Productos y stock · Clientes y Club · Finanzas · Equipo · Menú y web · Sistema) con íconos de color. Las pantallas hermanas quedan en una sola entrada con pestañas arriba: *Tablero del negocio* (Tablero · Ventas por canal), *Ventas y cobros*, *Pedidos online y envíos* (Pedidos · Envíos y tarifas · Andreani · Correo Argentino), *Variantes, fotos y video*, *Club de clientes* (+ Cliente 360), *Atención al cliente* (Bandeja · Mensajes de redes), *Marketing y campañas* (Campañas · Ruleta · Push), *Tienda online* (Productos y secciones · Diseño), *Redes y canales de venta* (TikTok · Instagram/Facebook · WhatsApp · Google Shopping · ChatGPT Ads · Pinterest · Marketplaces) e *Integraciones y apps*. De ~50 entradas a 30; no se quitó ninguna pantalla ni permiso.
- **Frente de tienda editorial** (`fuentes/fx_front.css` + `fuentes/fx_front.js`, textos en `fuentes/fx_cfg.js`), inspirado en las plantillas de moda: barra de anuncios que rota (envíos, cupón, mayorista), encabezado fijo con menú de categorías, favoritos y Club (computadora), portada grande con ilustraciones de los productos, 4 beneficios con los datos reales del local, «Comprá por categoría» en tarjetas, **Los infaltables**, banners de cupón y precio por mayor, Visto en TikTok, «Toda la tienda» con buscador y filtros, y pie completo (Tienda · Ayuda con «Cómo comprar», envíos y medios de pago · Contacto · medios de pago). Siempre en modo claro.
- **Sin duplicados en la tienda:** la franja de bienvenida y la de mayorista quedan en las tarjetas de promoción; «Visitanos» queda en el pie y el mapa; sin avisos de alcohol/tabaco (`S.cfg.restricted=false`: los cupones ya no dicen «Excluye tabaco»).
- Arreglos: ilustraciones de *Gorra plana snapback*, *Cadena con dije* y *Pulsera de acero* (salían como remera); textos ilegibles por el modo oscuro del menú base.
- `nl_store.js` acepta ilustraciones de otro rubro (`window.FX_SHAPES`) y el texto de «Talle único» (`FX.unico`): lo usa la demo Bazar Salta, que se arma sobre esta misma base.
- Pruebas: panel 184/184 (`fuentes/ur_test.py`, con las secciones nuevas), frente 37/37 (`fuentes/fx_test.py`, computadora y celular). `fuentes/ur_store_test.py` ya fallaba antes de este cambio (busca categorías de ropa que esta demo no tiene).
- **Carrito con el diseño nuevo (2026-11-29):** pasos en píldoras, título y total grandes, una sola miniatura por producto (se veía además una imagen rota), sugerencias «¿Le sumás algo más?» sin repetir el mismo producto por cada color y con su ilustración, opciones de entrega como tarjetas, el seguimiento en vivo aparece sólo con «Envío local», sin la barra de «combos para envío gratis» (quedó la de monto), botón de WhatsApp fijo abajo y «Vaciar pedido» / «Seguir comprando» discretos. En la computadora el carrito ocupa todo el alto. Pruebas del frente: 49/49.

## Checkout online: vender y cobrar en la tienda, como Empretienda (2026-11-29)
- En el carrito, **«Finalizar compra»** abre el checkout (queda «Pedir por WhatsApp» como alternativa): **1 Tus datos** (email, nombre, celular, DNI opcional; se recuerdan para la próxima) · **2 Entrega** (retiro sin cargo, o código postal → cadetería propia, Andreani y Correo Argentino a domicilio o a sucursal, con precio y demora; envío bonificado desde $ 80.000) · **3 Pago** (Mercado Pago con cuotas, **transferencia con −10 %** con alias/CBU y comprobante, o efectivo al retirar). Resumen fijo al costado con promociones, cupón y total.
- Al confirmar, el pedido **entra solo a «Pedidos online y envíos»** con el stock online reservado, los datos del cliente y el estado del pago: *pago confirmado* (Mercado Pago, nace la venta online), *transferencia a verificar* (botón «Confirmar transferencia recibida») o *paga al retirar* (botón «Cobrado al retirar»).
- Pantalla de confirmación con número de pedido y **«Seguí tu pedido»** en el pie (número + email o celular).
- Configuración en **Menú y web → Tienda online → Checkout y cobros**: Mercado Pago (modo demo / producción, public key), transferencia (%, alias, CBU, titular, banco, plazo), efectivo, retiro, cadetería (códigos postales, costo, demora) y envío bonificado; métricas de los últimos 30 días.
- **En la demo el pago con Mercado Pago se simula** (aprobado / rechazado). Para cobrar de verdad falta una función de servidor del comercio (p. ej. Supabase Edge Function o Vercel) que cree la preferencia de Checkout Pro con su Access Token y reciba la notificación de pago; el Access Token nunca va en la página. Transferencia y efectivo funcionan sin integraciones.
- Archivos: `fuentes/ur_checkout.js` (panel: cálculo, pedido, pagos, seguimiento, pantalla) y `fuentes/fx_checkout.js/.css` (tienda). Prueba de punta a punta: `python3 fuentes/fx_checkout_test.py index.html` → 50/50 (computadora y celular).
- Pie: legales, idioma y acceso del equipo en una barra; firma de Vincular Business aparte; sin chips de medios de pago.

## V27.46 · cobros, legales de la web y venta fraccionada (30/11/2026)
- **Vender fraccionado:** en Vender, cada renglón tiene «✂️ Fraccionar»: ¼, ½, ¾, otra fracción, por importe ($) o unidades sueltas del envase (cigarrillos, huevos, caramelos); el precio y el stock se descuentan en proporción.
- **Aviso de transferencias:** cuando una venta o cobro entra por transferencia o QR, el sistema confirma **por voz** y con **notificación** que la plata ya impactó (botón «💸 Cobros» con el historial, voz y notificaciones activables y «Simular transferencia»). En la demo la acreditación es simulada; en el sistema del cliente se conecta con su cuenta de Mercado Pago u otra billetera.
- **Pie de la web:** razón social, CUIT, condición frente al IVA, domicilio y contacto, con el **QR de Data Fiscal (F. 960/D de ARCA)** y el **botón de arrepentimiento** (Res. 424/2020): sin registrarse, entrega un código de identificación al instante y el pedido aparece en «💸 Cobros → Arrepentimientos». Los datos fiscales son de ejemplo.
- Módulo común en `fuentes/comercio/vb_comercio.js` con la configuración `fuentes/comercio/vb_comercio_cfg.js`; se aplica con `python3 fuentes/comercio/vb_comercio.py index.html` (incluido en el armado).

## V27.47 · Escanear con el celular y sin control de edad
- **📷 Escanear** (botón flotante en el panel, en celular y tablet): lee códigos de barras (EAN, Code 128, etc.) y QR con la cámara y escribe el código en el campo que estabas usando (Vender, stock, ticket, patente, DNI, socio, cliente…) y lo confirma con Enter. Si no hay campo elegido usa el buscador de la pantalla. Linterna si el equipo la tiene y carga manual de respaldo. En Chrome/Android usa el lector del navegador; en iPhone carga un lector alternativo.
- **Sin verificación de edad ni horario de venta de alcohol** en la tienda online de las demos (queda solo en AlmacenRAVE). Se aplica en el armado (`vb_comercio.py`); para conservarla: `VB_EDAD=1`. La leyenda legal «Prohibida su venta a menores de 18 años» se mantiene donde hay bebidas alcohólicas (Ley 24.788).

## V27.49 · Botones flotantes ordenados
- Escanear 📷, Cobros 💸, «Cómo probar la demo» 💡 y el Asistente van en **una sola columna** abajo a la derecha, por encima de la barra inferior del celular y de la barra «Ver ticket y cobrar».
- En el celular son botones redondos de 44 px; se esconden mientras se desplaza la pantalla y mientras hay un diálogo abierto, y la página deja espacio abajo para que nada quede tapado. En compu el escáner aparece sólo en equipos táctiles.

## V27.49 · Vender más limpio
- **Renglón compacto:** nombre, cantidad con − y +, precio e importe en una línea; la categoría del renglón se oculta.
- **Fraccionar** aparece sólo en el renglón que estás editando, detrás del botón ✂️ (abierto si el renglón ya está fraccionado).
- **Compu:** el ticket es una columna fija; si hay muchos renglones se desplazan ellos y el **Total y «Cobrar» quedan siempre a la vista**.
- **Más acciones** (presupuesto, envío, ingreso y egreso de efectivo, pantalla del cliente, tickets en espera) plegadas debajo de «Cobrar».
- **Celular:** teclas F1–F12 y rubros en una fila deslizable, sin el texto de ayuda ni los avisos de impresora y lector, y barra «Ver ticket y cobrar» con el total.

## V27.49 · Mismo orden en todas las demos
- Al entrar al panel se abre **Resumen con «¿Qué querés hacer?»** (también en Centro de Salud y Gimnasio, que abrían en su tablero; el tablero sigue primero en su sección).
- El menú usa los mismos nombres: la web pública se llama **Tienda online**, **Carta online** (gastronomía), **Turnero online** (spa y salud) o **Web del gimnasio**; «Launch pad» pasa a **Primeros pasos**; la sección de clientes es **Clientes y fidelidad**; en Salud, **Gestión de caja** va primero en «Ventas y caja».

## V27.49 · Caja del día con movimiento y listas cómodas en el celular
- En la demo, la **caja abierta arranca a la mañana** y las ventas de ejemplo de hoy quedan dentro del turno, con un ingreso y un egreso de ejemplo: «Gestión de caja» muestra ventas, ticket promedio y efectivo esperado en lugar de ceros. Se hace una sola vez por juego de datos de ejemplo y nunca toca ventas reales.
- En el celular, las pestañas de categorías (Stock, Precios…) van en una fila deslizable en lugar de ocupar media pantalla.

## V27.49 · Productos sin foto con ícono
- En Vender, los productos que no tienen foto muestran un **ícono del producto sobre un color suave** (🧉 yerba, 🍷 vino, ⌚ reloj, 🧢 gorra…) en lugar del carrito gris. Si no hay ícono para ese producto, va la inicial. Es sólo visual: no cambia los datos.
