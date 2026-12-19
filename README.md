# Isabella Cruz Atelier · Tienda web

Página de la marca Isabella Cruz Atelier (Cali, Colombia): catálogo de prendas, bolso de compras y pedidos por WhatsApp.

Sitio publicado: https://isabellacruzatelier.netlify.app

## Cómo funciona

| Pieza | Dónde vive | Qué hace |
| --- | --- | --- |
| Diseño, textos y fotos | Carpeta `public/` de este repositorio | Netlify publica solo esta carpeta |
| Prendas, precios, tallas y estados | Hoja de Google "Isabella Cruz Atelier · Productos de la página", pestaña `Productos` | El navegador de cada visitante la lee al abrir la página |
| Bolso de compras | Navegador de cada clienta (localStorage) | No se guarda en ningún servidor |
| Pedido y pago | WhatsApp de Isabella y link de pago de Bold | La página solo arma el mensaje; ningún pago pasa por aquí |

Si la hoja de Google no responde, la página usa una copia de respaldo de las prendas que va dentro de `public/index.html` (constante `RESPALDO`).

## Qué se cambia dónde

- **Productos, precios, tallas, unidades, fotos nuevas:** en la hoja de Google. No hace falta tocar este repositorio.
- **Diseño, textos, secciones, número de WhatsApp:** en `public/index.html`. El bloque `TIENDA` al inicio del script tiene el número de WhatsApp y el código de la hoja.
- **Fotos que viven en la página:** carpeta `public/img/` en formato WebP. Cada foto tiene una versión grande (`nombre.webp`) y una pequeña para las tarjetas (`nombre-sm.webp`). En la hoja se escriben como `cat/danna.jpg`; la página las convierte sola a `.webp`.

Cada cambio que se sube a la rama `main` se publica solo en Netlify (cuando el proyecto de Netlify está conectado a este repositorio).

## Seguridad

- Sitio estático: no hay servidor, base de datos, contraseñas ni panel de administración en la página.
- HTTPS obligatorio (Netlify).
- `public/_headers` agrega reglas para el navegador: solo se carga contenido de la propia página, de Google (hoja, fotos de Drive y fuentes); nadie puede meter la página en un marco; cámara, micrófono y ubicación bloqueados.
- Lo que llega de la hoja se muestra como texto, nunca como código.
- El código de la página está en `public/app.js`, y la política de seguridad solo deja correr ese archivo: aunque alguien lograra colar código, el navegador no lo ejecuta.
- El bolso guardado en el navegador se revisa al abrir la página; los precios siempre salen de la hoja.
- El repositorio es público a propósito: el código de una página estática ya lo puede ver cualquier visitante desde su navegador, y aquí no hay contraseñas ni datos privados. Así Netlify (plan gratis) puede publicar cada cambio automáticamente. Nunca subir a este repositorio contraseñas, llaves de API ni datos de clientas.
- Las llaves reales son las cuentas: Google (hoja), GitHub (este repositorio) y Netlify. Todas deben tener verificación en dos pasos.
- La hoja debe estar compartida como "Cualquier persona con el enlace: Lector", nunca como Editor. No guardar en ella costos ni datos de clientas.
