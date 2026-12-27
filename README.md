# SkyCast – Weather Forecast Website

SkyCast is a responsive weather app that shows real-time weather and gives recommendations based on current conditions.

**Live demo:** https://skycast-weather-app-puce.vercel.app

## Features

- Search for weather by city name
- Check the weather for your current location
- Weather icons that change with the conditions, plus condition details
- Recommendations based on the current weather
- Responsive design

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Router
- Lucide React (icons)
- Browser Geolocation API
- Vercel (hosting)

## Getting Started

You need [Node.js](https://nodejs.org/) (a current LTS version) and npm.

```bash
git clone https://github.com/foujia00/skycast-weather-app.git
cd skycast-weather-app
npm install
npm run dev
```

Open the local address shown in the terminal (usually http://localhost:5173).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build |
| `npm run lint` | Checks the code with ESLint |

## Author

**Foujia Tarannum Protiva**
[GitHub](https://github.com/foujia00) · [LinkedIn](https://www.linkedin.com/in/foujia-tarannum-protiva-9159b4440/)



# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
