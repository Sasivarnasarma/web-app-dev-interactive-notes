<div align="center">

# 🎓 Web App Dev Interactive Notes (WAD Notes)

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Ready-success?style=for-the-badge&logo=pwa)

</div>

A comprehensive, highly interactive Progressive Web App (PWA) designed to teach modern Web Application Development. Built with a stunning "Dark Glassmorphism" aesthetic, this platform features 20 in-depth modules ranging from HTML/CSS fundamentals to advanced React, Software Architecture, and Cloud Computing.

## 💡 The Story Behind the Project

> Three days before my exam, I finally decided it was time to study for Web Application Development. But the moment I opened the course materials, I was greeted by more than 15 lecture slides and countless PDFs. Just looking at them made me feel bored and unmotivated.
>
> Instead of forcing myself to read through every single slide, I thought of a different idea. What if studying could be more interactive and less stressful? That small thought slowly turned into this project. I started building an interactive website that gathered all the important notes in one place, along with quizzes to test my understanding.
>
> As I worked on it, I realized the project was not only helping me prepare for my exam, but also helping me truly understand the module in a more enjoyable way. Rather than switching between multiple PDFs, I had everything organized inside a single website. In the end, what started as exam stress became a project that made learning simpler, more engaging, and even fun.

## ✨ Features

- **📚 20 Comprehensive Modules**: Covers everything from basic web fundamentals to advanced concepts like MVC architecture, JWT authentication, and containerization.
- **🧠 Interactive Quizzes**: Each section concludes with a dynamic quiz to test your knowledge, complete with instant feedback and detailed explanations.
- **📈 Progress Tracking**: Automatically tracks completed modules and quiz scores locally using `localStorage`.
- **🎨 Dark Glassmorphism UI**: A highly polished, modern user interface powered by Tailwind CSS v4 and fluid animations via Motion.
- **📱 PWA Ready**: Fully installable as a Progressive Web App for fast, offline access across desktop and mobile devices.
- **🛡️ Type-Safe & Robust**: Built with strict TypeScript and managed via ESLint and Prettier for flawless code quality.

## 🛠️ Tech Stack

### Core
- **Framework**: [React 19](https://react.dev/) ⚛️
- **Language**: [TypeScript](https://www.typescriptlang.org/) 📘
- **Bundler**: [Vite 6](https://vitejs.dev/) ⚡
- **Routing**: [React Router v7](https://reactrouter.com/) 🛣️

### Styling & UI
- **CSS Framework**: [Tailwind CSS v4](https://tailwindcss.com/) 🌊
- **Animations**: [Motion](https://motion.dev/) 🚀
- **Icons**: [Lucide React](https://lucide.dev/) ✨

### Tooling & Quality
- **PWA Integration**: `vite-plugin-pwa` 📱
- **Linting**: ESLint 9 (Flat Config) 🧹
- **Formatting**: Prettier 💅
- **Package Manager**: pnpm 📦

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+) and [pnpm](https://pnpm.io/) installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Sasivarnasarma/web-app-dev-interactive-notes.git
   cd web-app-dev-interactive-notes
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Start the development server:**
   ```bash
   pnpm dev
   ```
   *The app will be running at `http://localhost:5173`.*

## 📜 Available Scripts

In the project directory, you can run the following commands:

- 🟢 `pnpm dev` - Starts the Vite development server with Hot Module Replacement (HMR).
- 💅 `pnpm format` - Automatically formats all source code using Prettier.
- 🧹 `pnpm lint` - Runs ESLint to identify code quality issues.
- 🔧 `pnpm lint-fix` - Runs ESLint and automatically fixes fixable issues.
- 🛡️ `pnpm typecheck` - Runs the TypeScript compiler to check for type errors without emitting built files.
- 🗑️ `pnpm clean` - Removes the `dist` folder to ensure a clean build slate.
- 🏗️ `pnpm build` - Compiles and bundles the application for production into the `dist` directory.
- 🔍 `pnpm preview` - Boots up a local static web server that serves the files from `dist` to preview the production build.

## 📂 Project Structure

```text
├── public/                 # 🖼️ Static assets (Favicons, PWA icons, etc.)
├── src/
│   ├── components/         # 🧩 Reusable React components (UI elements, Quiz Engine, Layouts)
│   ├── config/             # ⚙️ Application configuration (Module definitions & routing mapping)
│   ├── data/               # 📊 Static data (Quiz questions, answers, and explanations)
│   ├── hooks/              # 🪝 Custom React hooks (e.g., useProgress for state management)
│   ├── pages/              # 📄 Individual module pages (Section1.tsx to Section20.tsx)
│   ├── App.tsx             # 🧭 Root application component and routing configuration
│   ├── index.css           # 🎨 Global Tailwind CSS imports and custom variables
│   └── main.tsx            # 🚀 React application entry point
├── package.json            # 📦 Project dependencies and npm scripts
├── tailwind.config.js      # 🌊 (Replaced by Tailwind v4 inline CSS configuration in index.css)
├── tsconfig.json           # 📘 TypeScript compiler configuration
└── vite.config.ts          # ⚡ Vite & PWA plugin configuration
```

## 👨‍💻 Author

**Sasivarnasarma**
- GitHub: [@Sasivarnasarma](https://github.com/Sasivarnasarma)

## 📄 License

This project is open-source and available for educational purposes.
