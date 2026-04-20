  # Cartelera de Hype

  Proyecto fullstack para procesar videos de YouTube con un sistema de "Nivel de Hype" calculado.

  ## Estructura

  ```
  prueba_tecnica_sundevs/
  ├── backend/         # API NestJS (puerto 3000)
  ├── frontend/        # App React + Vite (puerto 5173)
  └── data/           # Mock JSON de YouTube
  ```

  ## Requisitos

  - Node.js 18+
  - npm 9+

  ## Instalación

  ### Backend

  ```bash
  cd backend
  npm install
  ```

  ### Frontend

  ```bash
  cd frontend
  npm install
  ```

  ## Ejecución

  ### Backend (Terminal 1)

  ```bash
  cd backend
  npm run start:dev
  ```

  El backend estará disponible en: `http://localhost:3000`

  ### Frontend (Terminal 2)

  ```bash
  cd frontend
  npm run dev
  ```

  La app estará disponible en: `http://localhost:5173`

  ## API

  ### GET /api/videos

  Retorna array de videos transformados con:

  ```json
  {
    "title": "string",
    "author": "string",
    "thumbnail": "url",
    "publishedAt": "Hace X días/meses",
    "hype": number
  }
  ```

  ## Lógica de negocio

  - El nivel de hype se calcula con la siguiente fórmula: (likes + comentarios) / vistas
  - Si el título contiene "tutorial" → el hype se multiplica por 2
  - Si no existen comentarios → hype = 0
  - Si las vistas son 0 → hype = 0
  
  ## Notas
  - El backend se encarga de limpiar y transformar los datos antes de enviarlos al frontend.
  - El frontend consume directamente el endpoint y muestra los datos en una grilla.
  - El video con mayor hype se destaca como “joya de la corona”.
  - Se implementó manejo de errores para imágenes que no cargan.
  
  ## Ejecución rápida

  Si ya tienes todo instalado:

  Terminal 1: cd backend && npm run start:dev

  Terminal 2: cd frontend && npm run dev