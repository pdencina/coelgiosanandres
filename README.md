# Propuesta de portada: Colegio San Andrés de Colina

Demo de una nueva portada web. **No es el sitio oficial del colegio.**

## Verla

Abre `public/index.html` en el navegador. Es un solo archivo, sin dependencias; solo las tipografías se cargan desde Google Fonts.

Los botones de WhatsApp abren el número real del colegio. No envíes mensajes de prueba.

## Editarla

Requiere Node.js. Edita los archivos de `src/` y vuelve a generar `public/index.html`:

```
npm run build
```

| Archivo | Qué contiene |
|---|---|
| `src/sitio.html` | Textos, estilos e interacción |
| `src/ilustracion.js` | Ilustración de los estudiantes (SVG) |
| `src/escudo.js` | Escudo en vector y trazos de la animación de entrada |
| `src/img/` | Fotos |
| `src/armar.js` | Une todo en `public/index.html` |

No edites `public/index.html` a mano: se sobrescribe al generar.

## Antes de usarla como sitio oficial

- Confirmar con el colegio la gratuidad, los teléfonos y las jornadas.
- Confirmar la autorización de uso de las fotos. La insignia y las fotos pertenecen al colegio.
- Quitar el aviso de propuesta y la etiqueta `noindex`, que hoy evita que aparezca en Google.
- Agregar los datos estructurados `School` de schema.org.
