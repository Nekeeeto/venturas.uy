# Canva Bulk Create — Venturas

> **Nota:** Desde Cursor no se puede operar tu cuenta de Canva.
> Las slides ya están generadas como PNG en `content/exports/` (listas para Instagram).
> Este README sirve si preferís el flujo Bulk Create dentro de Canva.

## Exports listos (recomendado)

```
content/exports/
  carrusel-01-7-senales/          (8 PNG)
  carrusel-02-analisis-a-medida/  (7 PNG)
  carrusel-03-gastronomia/        (7 PNG)
  carrusel-04-retail-pos/         (7 PNG)
  carrusel-05-antes-despues/      (8 PNG)
  carrusel-06-integraciones/      (6 PNG)
  carrusel-07-ia-sin-humo/        (7 PNG)
  carrusel-08-proceso/            (6 PNG)
  carrusel-09-portfolio-gastro/   (6 PNG)
  caso-vesta/                     (8 PNG)
  caso-smashed-burgers/           (8 PNG)
  caso-casa-miguel/               (6 PNG)
  caso-pyro/                      (7 PNG)
  caso-pos/                       (7 PNG)
  post-01-oferta-analisis/        (1 PNG)
  post-02-software-correcto/      (1 PNG)
  post-05-sin-brief/              (1 PNG)
  post-06-que-no-construir/       (1 PNG)
```

Regenerar:
```bash
python3 content/canva/generate_slides.py
```

Captions: `*-caption.txt` en esta carpeta.

## Archivos CSV (Bulk Create en Canva)

| Archivo | Uso |
|---------|-----|
| `carrusel-01-7-senales.csv` | 8 slides |
| `carrusel-02-analisis-a-medida.csv` | 7 slides |
| `carrusel-03-gastronomia.csv` | 7 slides |
| `carrusel-04-retail-pos.csv` | 7 slides |
| `carrusel-05-antes-despues.csv` | 8 slides |
| `carrusel-06-integraciones.csv` | 6 slides |
| `carrusel-07-ia-sin-humo.csv` | 7 slides |
| `carrusel-08-proceso.csv` | 6 slides |
| `carrusel-09-portfolio-gastro.csv` | Portfolio gastro |
| `caso-vesta.csv` | Caso Vesta |
| `caso-smashed-burgers.csv` | Caso Smashed |
| `caso-casa-miguel.csv` | Caso Casa Miguel |
| `caso-pyro.csv` | Caso PYRO |
| `caso-pos.csv` | Caso POS |
| `post-01-oferta-analisis.csv` | Post oferta |
| `post-02-software-correcto.csv` | Post dolor |
| `post-05-sin-brief.csv` | Post objeción |
| `post-06-que-no-construir.csv` | Post objeción |

## Setup de la plantilla (una sola vez)

1. Abrí Canva → **Instagram Carousel** (1080×1350) o documento personalizado.
2. Creá **1 página master** con estos text boxes (nombres exactos ayudan):
   - `eyebrow` — arriba, tracking wide, 12–14px
   - `title` — tipografía grande bold (centro)
   - `body` — secundario debajo del title
   - `cta` — botón o texto abajo (puede quedar vacío en slides 1–7)
   - `footer` — `venturas.uy` chico abajo
3. Brand Kit:
   - Fondo `#0D0D1A`
   - Acento gradiente `#7B2FF7` → `#FF6EC7`
   - Texto blanco / gris claro
   - Logo horizontal arriba a la izquierda (fijo, no viene del CSV)
4. Duplicá la página hasta tener el layout cómodo; Bulk Create igual rellena desde el CSV.

## Cómo generar el carrusel

1. En el editor: panel **Apps** → **Bulk Create** (o *Creación masiva*).
2. **Upload data** → subí `carrusel-01-7-senales.csv`.
3. Conectá cada columna al text box correspondiente:
   - `eyebrow` → campo eyebrow
   - `title` → title
   - `body` → body
   - `cta` → cta
   - `footer` → footer
4. Output: **1 design with multiple pages** (un archivo, 8 páginas).
5. Create → revisá slide 8 (CTA) y exportá PNG o publicá a Instagram.

## Tips

- Si el `cta` vacío se ve raro en slides 1–7: ocultá ese elemento en la plantilla base y dejalo solo en una variante de página CTA, o usá opacidad 0 cuando el campo venga vacío (ajuste manual rápido en esas páginas).
- Alternativa simple: dos layouts en el mismo doc — *slide normal* y *slide CTA* — y generá en dos tandas filtrando filas.
- Caption: copiá `carrusel-01-caption.txt` al publicar.

## Columnas del CSV

| Columna | Qué va en el diseño |
|---------|---------------------|
| `slide_number` | Referencia (opcional mapear) |
| `eyebrow` | Label chico arriba |
| `title` | Texto principal |
| `body` | Apoyo |
| `cta` | Solo slide 8 |
| `footer` | venturas.uy |
