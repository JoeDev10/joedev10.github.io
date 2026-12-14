# Niebla Alta · web demo de cabaña

Página de demostración de una cabaña turística, hecha por **MJR Digital** para mostrarle a dueños de cabañas y quintas cómo puede quedar su web. Los datos (nombre, tarifas, testimonios, número de WhatsApp) son de ejemplo.

- HTML, CSS y JavaScript puro, sin paso de build: se sube tal cual a GitHub Pages.
- Entrada en 3D (Three.js): un bosque de noche que se recorre al bajar y termina en la foto de la cabaña. Si el teléfono no soporta 3D, o la persona tiene activado "reducir movimiento", se muestra la foto directamente.
- Animaciones con GSAP + ScrollTrigger y scroll suave con Lenis.
- Las librerías están dentro de `vendor/` (no dependen de un CDN), así la página carga rápido y no se cae si un servidor externo falla.

## Cómo adaptarla a una cabaña nueva

Todo lo que cambia de un cliente a otro está en el bloque `CONFIG`, al principio de `js/main.js`:

| Qué | Dónde en `CONFIG` |
| --- | --- |
| Nombre, ubicación, frase de entrada | `nombre`, `ubicacion`, `frase`, `bajada` |
| WhatsApp | `whatsapp` (número completo sin `+` ni espacios, ej.: `5492944123456`) y `whatsappVisible` |
| Textos de noche / atardecer / día | `momentos` |
| Galería y ambientes | `galeria`, `adentro` (archivo, título y texto de cada foto) |
| Comodidades, capacidad, distancias | `comodidades`, `capacidad`, `maxHuespedes`, `distancias` |
| Tarifas y temporadas | `temporadas` (precio por noche, meses, mínimo de noches) y `notaTarifas` |
| Testimonios | `testimonios` |
| Créditos de las fotos | `creditos` |

El calendario usa `temporadas` para calcular el estimado y arma el mensaje de WhatsApp con las fechas y la cantidad de personas.

### Cambiar las fotos

Las fotos están en `fotos/`. Para cambiar una, reemplazá el archivo **con el mismo nombre**:

| Archivo | Dónde aparece |
| --- | --- |
| `cabana-noche.webp` | Final de la entrada 3D y botón "De noche" |
| `cabana-atardecer.webp`, `cabana-dia.webp` | Botones "Al atardecer" y "De día" |
| `bosque-niebla.webp`, `lago.webp`, `deck.webp`, `hot-tub.webp`, `sendero.webp`, `montanas.webp` | Galería horizontal (`bosque-niebla` también va de fondo en el cierre) |
| `living.webp`, `hogar.webp`, `dormitorio.webp` | Sección "Adentro" |

Recomendado: WebP, 1600 px de ancho, calidad 75. Con ffmpeg:

```bash
ffmpeg -i foto-original.jpg -vf "scale=1600:-2" -c:v libwebp -quality 75 fotos/cabana-noche.webp
```

Si agregás o sacás fotos de la galería, actualizá la lista `galeria` en `CONFIG`.

## Verla en tu computadora

Hace falta un servidor local (los módulos de JavaScript no funcionan abriendo el archivo con doble clic):

```bash
python3 -m http.server 8000
```

Y abrí `http://localhost:8000`.

## Publicar en GitHub Pages

En el repositorio: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**. En uno o dos minutos queda online.

## Créditos de las fotos

Fotos de [Wikimedia Commons](https://commons.wikimedia.org) con licencias Creative Commons que permiten usarlas citando al autor. Los créditos también aparecen en el pie de la página (desde `CONFIG.creditos`). Se redimensionaron y se pasaron a WebP.

- La cabaña de noche: [Markus Trienke](https://commons.wikimedia.org/wiki/File:Harjaj%C3%A4rvi_cabin_(15856215607).jpg) · CC BY-SA 2.0
- La cabaña al atardecer: [Nuklear1234](https://commons.wikimedia.org/wiki/File:CottageNorway.jpg) · CC BY-SA 4.0
- La cabaña de día: [Jules Verne Times Two](https://commons.wikimedia.org/wiki/File:Cabin_next_to_the_Fr%C3%B8ylandsvatnet,_Sandnes,_Norway_julesvernex2-2.jpg) · CC BY-SA 4.0
- Bosque con niebla: [Ernst Vikne](https://commons.wikimedia.org/wiki/File:Fog_in_a_forest,_Telemark_2.jpg) · CC BY-SA 2.0
- El lago: [Vyacheslav Argenberg](https://commons.wikimedia.org/wiki/File:Ergaki,_Artists%27_Lake_and_pine_trees,_Sayan_Mountains,_Russia.jpg) · CC BY 4.0
- El deck: [Theonly1](https://commons.wikimedia.org/wiki/File:Blockhuette.JPG) · CC BY-SA 3.0
- Hot tub: [Øyvind Holmstad](https://commons.wikimedia.org/wiki/File:Badestamp_-_Dyssekilde_%C3%B8kolandsby_ecovillage_Denmark.jpg) · CC BY-SA 4.0
- Senderos: [Basile Morin](https://commons.wikimedia.org/wiki/File:Wooden_staircase_steps_in_the_forest_of_Hallasan_Park_Eorimok_Trail_at_dusk_on_Jeju_Island_in_South_Korea.jpg) · CC BY-SA 4.0
- Las montañas: [Simone Dal Pra'](https://commons.wikimedia.org/wiki/File:Autumn_in_Pordoi_Pass.jpg) · CC BY-SA 4.0
- El living: [ChrisCaparro](https://commons.wikimedia.org/wiki/File:Brier_Living_Room.jpg) · CC BY-SA 4.0
- El hogar a leña: [Andrew Fogg](https://commons.wikimedia.org/wiki/File:Another_fire_(92665439).jpg) · CC BY 2.0
- El dormitorio: [HoffnungstraegerStift](https://commons.wikimedia.org/wiki/File:Beispiel_Elternschlafzimmer.jpg) · CC BY-SA 4.0

Cuando uses la demo para un cliente real, reemplazá estas fotos por las de su cabaña y actualizá los créditos.

## Créditos técnicos

- [GSAP](https://gsap.com) y ScrollTrigger · licencia estándar de GreenSock
- [Lenis](https://github.com/darkroomengineering/lenis) · MIT
- [Three.js](https://threejs.org) · MIT
- Tipografías [Fraunces](https://fonts.google.com/specimen/Fraunces) e [Inter](https://fonts.google.com/specimen/Inter) · SIL Open Font License
