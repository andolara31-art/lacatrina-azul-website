# La Catrina Azul

Carta digital y reservas de un restaurante mexicano en Palmares. El visitante puede explorar los platos, encontrar la ubicación y enviar una solicitud de mesa.

[Abrir demo](https://lacatrina-azul-website.vercel.app) · [Vista móvil](docs/preview/mobile.jpg)

![Vista de La Catrina Azul](docs/preview/desktop.jpg)

## Cómo funciona una reserva

[Reservation.tsx](src/components/sections/Reservation.tsx) recoge los datos de la mesa y envía un formulario a Web3Forms. Mientras espera la respuesta, desactiva el botón para evitar envíos duplicados. Si falla la petición, conserva los datos y anuncia el error. La confirmación de la mesa queda a cargo del restaurante.

La carta está en [menu.ts](src/data/menu.ts). Cada plato se muestra con [SmartImage](src/components/shared/SmartImage.tsx), que gestiona la carga de imágenes. El [encabezado](src/components/sections/Navbar.tsx) adapta la navegación a pantallas pequeñas y devuelve el foco al botón al cerrar con Escape.

**Tecnologías** · React, TypeScript, Vite, Tailwind CSS y Framer Motion.

## Desarrollo local

Con Node.js 24 y npm, ejecutá estos comandos desde la raíz del repositorio.

```sh
npm ci
npm run dev
```

## Verificación

```sh
npm run lint
npm run build
npm run preview
```

## Archivos de imagen

Si una imagen no carga, `SmartImage` muestra el diseño alternativo de la tarjeta. Para sustituir las fotografías sin modificar el código, usá las siguientes rutas.

```
public/images/hero-bg.png
public/images/about-interior.png
public/images/menu/taco-pastor.png
public/images/menu/ceviche.png
public/images/menu/burger-fusion.png
public/images/menu/quesabirria.png
public/images/menu/tres-leches.png
public/images/menu/margarita-azul.png
public/images/gallery/catrina-mural.png
public/images/gallery/catrina-corner.png
public/images/gallery/ambiente.png
public/images/gallery/barra.png
```
