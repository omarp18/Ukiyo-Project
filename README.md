# Ukiyo Joyería

Base de tienda online construida con Vite + React + Tailwind CSS + Framer Motion.

## Correr el proyecto

```bash
npm install
npm run dev
```

Luego abre la URL que te muestre Vite en la terminal.

## Estructura

```text
public/
  images/
    logo-blue.jpg
    logo-white.png
    product-al-mar.png
    product-koa.png
    product-langosta.png
    product-malu.png
    product-nana.png
src/
  components/
    CartDrawer.jsx
    CheckoutForm.jsx
    Header.jsx
    HeroSection.jsx
    ProductCard.jsx
  data/
    products.js
  lib/
    format.js
  App.jsx
  index.css
  main.jsx
index.html
vite.config.js
package.json
```

## Cambiar imágenes

1. Reemplaza cualquier archivo dentro de `public/images/` por tu nueva foto.
2. Si cambias el nombre del archivo, actualiza la ruta en `src/data/products.js`.
3. Si quieres agregar más piezas, duplica un objeto dentro de `products` con su `id`, `name`, `price`, `category` e `image`.

## WhatsApp

Edita el número de WhatsApp en `src/App.jsx`:

```js
const WHATSAPP_NUMBER = '50760000000';
```

Pon ahí el número real de la dueña en formato internacional de Panamá, sin `+`.

## Supabase: sesión real y carrito sincronizado

1. Copia `.env.example` a `.env`.
2. Crea un proyecto en Supabase.
3. En el panel de Supabase, ve a `SQL Editor` y ejecuta el contenido de `supabase/schema.sql`.
4. En `Project Settings > API`, copia:
   - `Project URL` en `VITE_SUPABASE_URL`
   - `anon public key` en `VITE_SUPABASE_ANON_KEY`
5. Reinicia Vite con `npm run dev`.

Cuando esas variables existen:

- El botón de cuenta permite crear cuenta o iniciar sesión.
- El carrito, perfil y preferencias de checkout se sincronizan en la nube.
- El cliente puede abrir la tienda en otro dispositivo y recuperar su sesión.

Si todavía no configuras Supabase, la tienda sigue funcionando en modo local con `localStorage`.
