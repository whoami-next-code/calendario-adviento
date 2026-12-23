# My Magical Advent Calendar · Mi amor

Calendario de Adviento interactivo: una colcha de 24 retazos. Algunos días esconden premios canjeables, como una torta de chocolate, un pollo a la brasa o un paseo por Huancayo.

## Premios para canjear

- Día 5: Paseo a la Laguna de Paca
- Día 7: Paseo al Parque de la Identidad Huanca
- Día 9: Torta de chocolate
- Día 13: Pollo a la brasa
- Día 16: Atardecer en el Cerrito de la Libertad
- Día 18: Tu antojo favorito
- Día 20: Paseo a Torre Torre
- Día 23: Una cita solo nuestra

Los cupones se guardan en **Mi cuponera**. Para canjearlos, ella te envía por WhatsApp al **931 005 970** una plantilla con la foto del premio.

Puedes cambiar esos nombres y textos en `js/surprises.js`.

Es un sitio estático. No necesita Node, base de datos ni servidor de desarrollo.

## Abrir en local

Abre `index.html` en el navegador, o sirve la carpeta:

```bash
python -m http.server 8877
```

Luego entra en `http://127.0.0.1:8877/index.html`.

## Subir a Git

El repositorio local ya está iniciado. Solo falta el primer commit y el remoto:

```bash
git add .
git commit -m "Calendario de Adviento para Milagros Rosario"
git branch -M main
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```

## Desplegar en AWS Amplify

1. Entra en [AWS Amplify](https://console.aws.amazon.com/amplify/).
2. Elige **Deploy from GitHub** y conecta el repositorio, rama `main`.
3. Amplify leerá `amplify.jsonc`: instalará con `npm install`, ejecutará `npm run build` y publicará la carpeta `dist`.
4. Publica. Amplify entregará una URL `https://….amplify.app`.

El sitio sigue siendo HTML, CSS y JS. El `package.json` solo existe para que Amplify pueda instalar y copiar esos archivos a `dist`.

El progreso y los premios canjeados se guardan en el navegador de quien abre el calendario.
