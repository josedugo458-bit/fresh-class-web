# Fre$h Class · Sitio web

Sitio web de **Fre$h Class**: overgrips, grips y dampeners para pádel y tenis.
*Passion become precision.*

Es un sitio estático (HTML + CSS + JavaScript, sin dependencias ni proceso de compilación), listo para publicarse gratis con **GitHub Pages**.

---

## Estructura

```
fresh-class-web/
├── index.html            ← página principal (one-page)
├── 404.html              ← página de error
├── robots.txt
├── .nojekyll             ← le indica a GitHub Pages que sirva los archivos tal cual
└── assets/
    ├── css/styles.css    ← estilos (paleta y tipografía del manual de marca)
    ├── js/config.js      ← ⚙️ WhatsApp, Instagram, TikTok y correo (editar aquí)
    ├── js/main.js        ← interacciones (menú, selector de color, formulario)
    ├── img/              ← logos, empaques, escenas de producto, favicon
    └── video/            ← videos de marca comprimidos para web
```

## Secciones

1. **Hero** con el video de marca y el tagline *Passion become precision*.
2. **Valores** (Estilo · Innovación · Personalización · Calidad) en una franja animada.
3. **Productos**: Overgrip Absorbent y Dampener Pro Feel con un selector de color que cambia el empaque, y Grip como "Próximamente". Cada botón abre WhatsApp con el producto y el color elegidos.
4. **Galería** con las escenas de producto del manual.
5. **La marca**: concepto y valores.
6. **Clubes y academias**: propuesta de consignación, exhibidor, comisión y activaciones.
7. **Preguntas frecuentes**.
8. **Contacto**: formulario que arma el mensaje y lo envía por WhatsApp (no necesita servidor).

---

## Antes de publicar: datos por completar

Abre `assets/js/config.js` y reemplaza:

| Campo | Valor actual | Qué poner |
|---|---|---|
| `whatsapp` | `573000000000` | Número real con indicativo, sin `+` (ej. `573001234567`) |
| `instagram` | `freshclass` | Usuario real de Instagram |
| `tiktok` | `freshclass` | Usuario real de TikTok |
| `email` | `hola@freshclass.co` | Correo real |

> El `$` no se puede usar en los usuarios de redes ni en dominios. Por eso el sitio usa `freshclass`.

---

## Ver el sitio en tu computador

Haz doble clic en `index.html` o, para simular un servidor:

```bash
cd fresh-class-web
python3 -m http.server 8000
# abre http://localhost:8000
```

---

## Publicar en GitHub Pages

### 1. Crear el repositorio en GitHub
En github.com → **New repository** → nombre sugerido: `fresh-class-web` → **sin** README ni .gitignore (este proyecto ya los trae) → *Create repository*.

### 2. Subir el código
El proyecto ya viene con Git iniciado y un primer commit en la rama `main`. Desde la carpeta del proyecto:

```bash
cd fresh-class-web
git remote add origin https://github.com/TU-USUARIO/fresh-class-web.git
git push -u origin main
```

### 3. Activar GitHub Pages
En el repositorio: **Settings → Pages → Build and deployment**
- *Source*: **Deploy from a branch**
- *Branch*: **main** / **(root)** → *Save*

En 1–2 minutos el sitio queda en:
`https://TU-USUARIO.github.io/fresh-class-web/`

### 4. (Opcional) Dominio propio, ej. `freshclass.co`
1. Compra el dominio y en su DNS crea un registro **CNAME** `www` → `TU-USUARIO.github.io`, y registros **A** para el dominio raíz apuntando a las IP de GitHub Pages (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153).
2. En **Settings → Pages → Custom domain** escribe el dominio y activa **Enforce HTTPS**.
3. GitHub creará el archivo `CNAME` en el repositorio automáticamente.
4. Actualiza el dominio en `robots.txt`.

---

## Editar contenido

- **Textos**: están en `index.html`, organizados por secciones con comentarios (`<!-- ============ PRODUCTOS ============ -->`).
- **Colores**: variables al inicio de `assets/css/styles.css` (`--navy`, `--magenta`, `--aqua`, `--lime`), tomadas del manual.
- **Imágenes de producto**: `assets/img/pack-<producto>-<color>.jpg`. Para cambiar una foto, reemplaza el archivo y conserva el nombre.
- **Agregar un producto**: duplica un bloque `<article class="product-card">` en `index.html`.

## Identidad visual

- Tipografía: **REM** (Google Fonts), igual que en el manual.
- Paleta: Azul petróleo `#00374B` · Magenta `#B10A4A` · Aqua `#92FCDD` · Verde lima `#CFEEA1`.
- Logos, empaques y videos: entregables de marca de 92clan.

## Pendientes sugeridos

- [ ] Fotos reales del producto (las muestras de China) y de jugadores en cancha.
- [ ] Precios cuando estén definidos.
- [ ] Logos de los clubes aliados.
- [ ] Tienda online o catálogo de WhatsApp Business.
- [ ] Analítica (Google Analytics o Meta Pixel) antes de lanzar la pauta.
- [ ] Política de tratamiento de datos (Ley 1581 de 2012) si se agrega un formulario que guarde datos.
