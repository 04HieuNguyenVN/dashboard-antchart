# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# Analytics Dashboard - React TypeScript

A comprehensive dashboard application built with React TypeScript featuring various chart types and data visualizations.

## 🚀 Features

- **Modern Stack**: React 18 + TypeScript + Vite
- **State Management**: Redux Toolkit for efficient state management
- **UI Components**: Ant Design for consistent and beautiful UI
- **Charts & Visualizations**: Ant Design Charts (@ant-design/plots) for interactive charts
- **Responsive Design**: Mobile-first responsive layout
- **Chart Types**: Line, Bar, Area, Pie, Scatter, Rose, Gauge, and Performance charts

## 📊 Chart Types Included

- **Line Chart**: Sales trend analysis
- **Column Chart**: User growth metrics
- **Pie Chart**: Platform distribution
- **Area Chart**: Revenue vs Profit comparison
- **Scatter Chart**: Correlation analysis
- **Rose Chart**: Weekly activity distribution
- **Gauge Chart**: Performance score indicator
- **Progress Charts**: System performance metrics

## 🛠️ Technologies Used

- React 18
- TypeScript
- Vite (Build tool)
- Redux Toolkit (State management)
- React Redux
- Ant Design (UI components)
- Ant Design Charts (@ant-design/plots)
- CSS Modules

## 📦 Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Dashboard/
│   │   ├── Dashboard.tsx
│   │   ├── Dashboard.module.css
│   │   └── MetricsCard.tsx
│   └── Charts/
│       ├── SalesChart.tsx
│       ├── UserGrowthChart.tsx
│       ├── CategoryChart.tsx
│       ├── PerformanceChart.tsx
│       ├── AreaChart.tsx
│       ├── GaugeChart.tsx
│       ├── ScatterChart.tsx
│       └── RoseChart.tsx
├── store/
│   ├── store.ts
│   ├── hooks.ts
│   └── slices/
│       └── dashboardSlice.ts
├── App.tsx
└── main.tsx
```

## 🎯 Key Features

### Dashboard Metrics

- Total Revenue tracking
- User growth analytics
- Performance indicators
- Real-time data updates

### Interactive Charts

- Smooth animations and transitions
- Responsive design for all screen sizes
- Customizable color schemes
- Tooltip information on hover
- Legend support

### Redux State Management

- Centralized state management
- Type-safe actions and reducers
- Easy data flow throughout the application
- Sample data generation for demo purposes

## 🔧 Customization

The dashboard uses sample data that can be easily replaced with real API data. Update the `dashboardSlice.ts` file to connect to your backend services.

### Adding New Charts

1. Create a new chart component in `src/components/Charts/`
2. Import and add it to the Dashboard component
3. Update the Redux store if new data types are needed

## 📱 Responsive Design

The dashboard is fully responsive and optimized for:

- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🎨 Theming

Ant Design's theming system is integrated for easy customization of colors, fonts, and component styles.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
