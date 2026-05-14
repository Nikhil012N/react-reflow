# VectoShift Frontend

A modern React-based web application for vector data processing and transformation pipelines.

## Overview

VectoShift is a powerful frontend application that provides an intuitive interface for creating, managing, and executing vector data processing pipelines. Built with React and modern web technologies, it offers real-time visualization, drag-and-drop pipeline building, and comprehensive data transformation capabilities.

## Features

- **Visual Pipeline Builder**: Drag-and-drop interface for creating complex data processing pipelines
- **Real-time Data Visualization**: Interactive charts and graphs for data analysis
- **Component Library**: Reusable pipeline nodes for common data operations
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, intuitive interface built with Tailwind CSS

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation

1. Dowunload the repository:
   ```bash
   cd vectoshift/frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Available Scripts

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

### `npm run lint`

Runs ESLint to check for code quality issues and potential bugs.

### `npm run lint:fix`

Automatically fixes linting issues where possible.

## Project Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable React components
│   │   ├── common/         # Shared components (BasePipelineNode, etc.)
│   │   └── pipeline/       # Pipeline-specific components
│   │  
│   ├── nodes/             # Node components
│   ├── store/             # Zustand store
│   └── styles/            # Global styles and CSS modules
│   
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## Key Components

- **BasePipelineNode**: Core component for pipeline visualization
- **PipelineEditor**: Main interface for building data pipelines
- **DataVisualizer**: Component for rendering charts and graphs
- **NodeLibrary**: Collection of available pipeline nodes

## Development

### Code Style

This project uses ESLint and Prettier for code formatting. Please ensure your code follows the established patterns:

- Use functional components with hooks
- Follow TypeScript best practices
- Write meaningful commit messages
- Add tests for new features

### Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## Deployment

For production deployment, see the deployment section in the main project README.

## Learn More

- [React Documentation](https://reactjs.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
