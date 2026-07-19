# Highlights Instagram — Venturas

## Cómo usar

1. Subí cada carpeta de stories como historias (en orden `story-01` …).
2. Destacá esas historias en una highlight.
3. Poné la portada desde `covers/{id}.png`.

## Portadas (`exports/highlights/covers/`)

| Archivo | Nombre en IG |
|---------|----------------|
| `analisis.png` | Análisis |
| `casos.png` | Casos |
| `senales.png` | Señales |
| `faq.png` | FAQ |
| `servicios.png` | Servicios |
| `proceso.png` | Proceso |
| `contacto.png` | Contacto |

Formato: 1080×1080. El texto está centrado para el recorte circular.

## Stories (`exports/highlights/{nombre}/`)

| Carpeta | Stories |
|---------|---------|
| `analisis/` | 5 — oferta del análisis |
| `casos/` | 7 — Vesta, Smashed, Casa Miguel, PYRO, POS |
| `senales/` | 7 — 5 señales + CTA |
| `faq/` | 7 — objeciones frecuentes |
| `servicios/` | 6 — qué construimos |
| `proceso/` | 6 — 4 pasos |
| `contacto/` | 5 — WA / mail / web |

Formato: 1080×1920.

## Regenerar

```bash
python3 content/canva/generate_highlights.py
```

## Orden sugerido en el perfil

1. Análisis  
2. Casos  
3. Señales  
4. FAQ  
5. Servicios  
6. Proceso  
7. Contacto  
