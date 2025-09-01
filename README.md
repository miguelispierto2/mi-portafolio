# Portafolio de Raquel Irene Andrés GonzaleZ

## Desarrollo local
```bash
npm install
npm run dev
```

## Construir para producción
```bash
npm run build
```

## Subir a Netlify
1. Ejecuta `npm run build` → se genera carpeta `dist/`.
2. Entra a [https://app.netlify.com](https://app.netlify.com).
3. Crea sitio nuevo → "Deploy manually".
4. Arrastra la carpeta `dist/` y listo.

## Configurar Formspree
1. Regístrate en [https://formspree.io](https://formspree.io).
2. Crea formulario y copia tu URL (ej: `https://formspree.io/f/abcd1234`).
3. Reemplaza en `src/components/Contact.jsx` la acción del `<form>`.
