# Eco Swift Client

Vue.js + TypeScript frontend for Eco Swift e-commerce application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy `.env.example` to `.env` and configure:
```bash
cp .env.example .env
```

3. Make sure the backend is running on `http://localhost:4000`

4. Run the development server:
```bash
npm run dev
```

5. Generate GraphQL types:
```bash
npm run codegen
```

## Project Structure

```
client/
├── src/
│   ├── apollo/         # Apollo Client configuration
│   ├── components/     # Vue components
│   ├── views/          # Page components
│   ├── router/         # Vue Router configuration
│   ├── stores/         # Pinia stores
│   ├── generated/      # Generated GraphQL types
│   ├── App.vue         # Root component
│   ├── main.ts         # Entry point
│   └── style.css       # Global styles
├── codegen.yml         # GraphQL codegen config
└── package.json
```

## Brand Colors

- Primary: `#313647`
- Secondary: `#435663`
- Accent: `#A3B087`
- Light: `#FFF8D4`

