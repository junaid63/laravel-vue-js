# Laravel + Vue.js Application

A modern Single Page Application (SPA) built with Laravel 12 and Vue.js 3, featuring a persistent master layout, client-side routing, and dynamic SEO management.

## 🚀 Tech Stack

- **Backend Framework**: Laravel (Latest)
- **Frontend Framework**: Vue.js 3 (Composition API)
- **Build Tool**: Vite
- **Routing**: Vue Router 4
- **SEO/Head Management**: @unhead/vue
- **Styling**: Tailwind CSS (Integrated)

## 🛠️ Installation & Setup

Follow these steps to set up the project locally.

### Prerequisites
- PHP 8.2+
- Composer
- Node.js & npm

### Backend Setup
1. Clone the repository (if applicable) or navigate to the project directory.
2. Install PHP dependencies:
   ```bash
   composer install
   ```
3. Copy `.env.example` to `.env` and configure your database:
   ```bash
   cp .env.example .env
   ```
4. Generate the application key:
   ```bash
   php artisan key:generate
   ```

### Frontend Setup
1. Install Node.js dependencies:
   ```bash
   npm install
   ```

## 🏁 Running the Application

You need to run two separate terminals for the development environment.

**Terminal 1: Start Laravel Server**
```bash
php artisan serve
```

**Terminal 2: Start Vite Dev Server**
```bash
npm run dev
```

Visit `http://127.0.0.1:8000` in your browser.

## 📂 Project Structure

- **`resources/js/app.js`**: Main entry point. Initializes Vue, Router, and Unhead.
- **`resources/js/App.vue`**: Root component rendering the router view.
- **`resources/js/router/index.js`**: Vue Router configuration.
- **`resources/js/layouts/MasterLayout.vue`**: Persistent layout with Header and Footer.
- **`resources/js/pages/`**: Page components (Index, About, Contact).
- **`resources/js/components/`**: Reusable UI components (Header, Footer).
- **`public/images/`**: Static assets like hero images and illustrations.

## ✨ Features

- **SPA Navigation**: Seamless transitions between pages without reloading.
- **Master Layout**: Header and Footer defined once and reused across all pages.
- **Dynamic SEO**: Unique `<title>` and `<meta name="description">` tags for every page.
- **Visual Assets**: Custom generated graphics for a professional look.

## 📝 License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
