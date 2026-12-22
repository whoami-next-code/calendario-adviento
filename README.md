# My Magical Advent Calendar · Milagros Rosario

Calendario de Adviento interactivo: una colcha de 24 retazos. Algunos días esconden premios canjeables, como una torta de chocolate o un pollo a la brasa.

## Premios para canjear

- Día 9: Torta de chocolate
- Día 13: Pollo a la brasa
- Día 18: Tu antojo favorito
- Día 23: Una cita solo nuestra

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

1. Entra en [AWS Amplify Hosting](https://console.aws.amazon.com/amplify/).
2. Elige **Create new app** y conecta el repositorio de Git.
3. Amplify detectará `amplify.yml`. No hace falta comando de build: el sitio ya es HTML, CSS y JS.
4. Publica. Amplify entregará una URL `https://….amplifyapp.com`.

El progreso y los premios canjeados se guardan en el navegador de quien abre el calendario.
