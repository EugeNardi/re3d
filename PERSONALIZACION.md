# 🎨 Guía de Personalización

## Cambiar Colores

### Paleta Principal
Edita `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#f0fdf4',   // Más claro
    500: '#22c55e',  // Color principal
    900: '#14532d',  // Más oscuro
  },
}
```

### Colores Sugeridos por Marca

**Eco/Sostenible** (Actual):
- Verde: `#22c55e`

**Tech/Moderno**:
- Azul: `#3b82f6`
- Púrpura: `#8b5cf6`

**Premium/Lujo**:
- Dorado: `#f59e0b`
- Negro: `#1f2937`

## Cambiar Imágenes

### Impresora 3D
En `src/components/Hero.jsx`, línea 171:

```jsx
<img 
  src="TU_URL_AQUI" 
  alt="Impresora 3D"
/>
```

### Fuentes de Imágenes Gratuitas
- **Unsplash**: https://unsplash.com/s/photos/3d-printer
- **Pexels**: https://pexels.com
- **Pixabay**: https://pixabay.com

### Búsquedas Recomendadas
- "3d printer ender"
- "3d printer creality"
- "fdm printer"
- "3d printing filament"

## Modificar Textos

### Nombre de la Empresa
Buscar y reemplazar "Eco3D" en todos los archivos.

### Eslogan Principal
`src/components/Hero.jsx`, línea 60:
```jsx
<h1>
  Imprime el futuro con{' '}
  <span>filamentos reciclados</span>
</h1>
```

### Descripción
Línea 73:
```jsx
<p>
  Transformamos botellas plásticas en filamentos...
</p>
```

## Ajustar Precios

`src/components/Products.jsx`, líneas 8-49:

```javascript
{
  name: 'Eco PET Básico',
  price: '24.99',  // Cambiar aquí
  // ...
}
```

## Modificar Estadísticas

### Hero Stats
`src/components/Hero.jsx`, líneas 127-141:

```jsx
<AnimatedCounter end={100} suffix="%" />  // Cambiar 100
<AnimatedCounter end={80} prefix="-" suffix="%" />  // Cambiar 80
<AnimatedCounter end={5} suffix="K+" />  // Cambiar 5
```

### Stats Section
`src/components/Stats.jsx`, líneas 6-39:

```javascript
{
  value: '500K+',  // Cambiar aquí
  label: 'Botellas Recicladas',
  // ...
}
```

## Personalizar Animaciones

### Velocidad de Partículas
`src/components/FloatingParticles.jsx`, línea 11:

```javascript
const duration = Math.random() * 10 + 10  // Cambiar 10
```

### Cantidad de Partículas
`src/components/Hero.jsx`, línea 11:

```jsx
<FloatingParticles count={30} />  // Cambiar 30
```

### Velocidad de Contadores
`src/components/AnimatedCounter.jsx`, línea 4:

```javascript
const AnimatedCounter = ({ end, duration = 2 }) // Cambiar 2
```

## Cambiar Fuentes

`tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['Inter', 'sans-serif'],  // Cambiar aquí
}
```

Agregar en `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

## Modificar Secciones

### Agregar Nueva Sección
1. Crear archivo en `src/components/MiSeccion.jsx`
2. Importar en `src/App.jsx`
3. Agregar entre otras secciones

### Eliminar Sección
En `src/App.jsx`, comentar o eliminar:
```jsx
// <Stats />  // Comentar para ocultar
```

## Contacto

### Email
Buscar "contacto@eco3d.com" y reemplazar.

### Teléfono
Buscar "+1 (555) 123-4567" y reemplazar.

### Ubicación
`src/components/Footer.jsx`, línea con MapPin.

## Redes Sociales

`src/components/Footer.jsx`, líneas 33-37:

```javascript
const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com/tu-pagina' },
  { icon: Twitter, href: 'https://twitter.com/tu-usuario' },
  // ...
]
```

## Certificaciones

`src/components/Sustainability.jsx`, línea 103:

```javascript
['ISO 14001', 'B Corp', 'Carbon Neutral', 'Fair Trade', 'Ocean Plastic']
```

## SEO

### Título y Descripción
`index.html`:

```html
<title>Tu Título Aquí</title>
<meta name="description" content="Tu descripción aquí" />
```

### Favicon
Reemplazar `/vite.svg` con tu logo.

## Idioma

Para cambiar a otro idioma, buscar y reemplazar todos los textos.
Mantener la estructura HTML/JSX.

## Colores de Productos

`src/components/Products.jsx`:

```javascript
{
  colorHex: '#E8E8E8',  // Cambiar color
  color: 'Natural',      // Cambiar nombre
}
```

## Animaciones Personalizadas

### Crear Nueva Animación CSS
`src/index.css`:

```css
@keyframes mi-animacion {
  0% { transform: scale(1); }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); }
}

.mi-clase {
  animation: mi-animacion 2s ease infinite;
}
```

### Usar en Componente
```jsx
<div className="mi-clase">
  Contenido animado
</div>
```

## Tips de Performance

1. **Reducir partículas en mobile**:
```jsx
<FloatingParticles count={window.innerWidth < 768 ? 15 : 30} />
```

2. **Lazy load de imágenes**:
```jsx
<img loading="lazy" src="..." />
```

3. **Reducir animaciones en mobile**:
```jsx
const isMobile = window.innerWidth < 768
<motion.div animate={!isMobile && { ... }}>
```

## Soporte

Para más ayuda, consulta:
- [Framer Motion Docs](https://framer.com/motion)
- [TailwindCSS Docs](https://tailwindcss.com)
- [React Docs](https://react.dev)
