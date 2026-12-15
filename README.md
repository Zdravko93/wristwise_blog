# ⌚ WristWise

### Explore watches. Understand watchmaking. Find your timepiece.

**WristWise** is an independent watch blog and an evolving web platform dedicated to the world of horology. From established watchmakers and independent microbrands to watchmaking history, technical insights, reviews, and buying guides, WristWise aims to make the world of watches more accessible, informative, and enjoyable.

Built with **Next.js, React, and Tailwind CSS**, the project combines an editorial approach to watch content with a long-term vision of becoming a platform where watch enthusiasts can discover, explore, and eventually discuss their favorite timepieces.

> A good watch doesn't have to come with a luxury price tag to be worth talking about.

![WristWise](./docs/images/readme-banner.png)

<p align="center">
  <a href="https://wristwisewatch.vercel.app">
    <img src="https://img.shields.io/badge/Live%20Website-Visit%20WristWise-black?style=for-the-badge&logo=vercel" alt="Live Website">
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2.7-black?logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/React-19.2.4-61DAFB?logo=react" alt="React">
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss" alt="Tailwind CSS">
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Deployment-Vercel-black?logo=vercel" alt="Vercel">
</p>

---

## 📑 Table of Contents

- [About the Project](#-about-the-project)
- [Editorial Direction](#-editorial-direction)
- [Features](#-features)
  - [Currently Implemented](#currently-implemented)
  - [Planned Features](#planned-features)
- [Screenshots](#-screenshots)
- [Technologies Used](#technologies-used)
  - [Main Dependencies](#main-dependencies)
  - [Development Tools](#development-tools)
- [Architecture and Code Organization](#architecture-and-code-organization)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running Locally](#running-locally)
  - [Available Scripts](#available-scripts)
- [Deployment](#-deployment)
- [Project Status](#-project-status)
- [Contributing](#-contributing)
- [Author](#-author)

---

## 📖 About the Project

WristWise is a watch-focused web project built around a genuine interest in watches, watchmaking, and the stories behind different timepieces.

The project aims to bring together informative articles, watch reviews, technical explanations, brand histories, comparisons, and practical buying guides in one place.

Rather than concentrating exclusively on luxury watchmaking, WristWise places particular emphasis on accessible and mid-range timepieces, exploring what makes watches interesting beyond their price tags.

Coverage is not limited to a particular country or watchmaking tradition. From Japanese and Swiss manufacturers to independent watchmakers and emerging microbrands, the goal is to explore a diverse range of brands, technologies, designs, and philosophies.

WristWise also serves as a personal development and portfolio project, providing an opportunity to design, build, maintain, and continuously expand a modern web application.

What starts as a watch blog is intended to evolve into something much broader: a platform for discovering watches, learning about horology, and eventually connecting with other watch enthusiasts.

---

## ⌚ Editorial Direction

WristWise aims to cover different aspects of the watch industry, with an emphasis on well-researched, informative, and engaging content.

Some of the main editorial areas include:

- **Watch Reviews:** In-depth discussions of individual watches, their design, specifications, strengths, and weaknesses.
- **Brand Histories:** Exploring the origins, development, and heritage of established and independent watchmakers.
- **Watchmaking & Horology:** Articles explaining the craftsmanship, engineering, and traditions behind mechanical and quartz watches.
- **Technical Articles:** Exploring movements, calibres, complications, materials, technologies, and other technical aspects of watchmaking.
- **Buying Guides:** Helping readers understand different watch categories, price segments, and purchasing considerations.
- **Comparisons:** Comparing watches, movements, brands, and different approaches to watchmaking.
- **Educational Articles:** Making watch-related terminology, concepts, and technologies easier to understand.
- **Industry & Brand Insights:** Exploring manufacturers, independent brands, microbrands, and developments across the watch industry.

### Brands and Watchmakers

The editorial scope includes a variety of watchmakers and manufacturers, such as:

- **Japanese Brands:** Seiko, Orient, Citizen, Casio, and others.
- **Swiss Brands:** Tissot, Hamilton, and other established manufacturers.
- **Independent Watchmakers:** Independent manufacturers and emerging microbrands.
- **International Brands:** Other manufacturers offering interesting designs, technologies, and value propositions.

This list is illustrative rather than exhaustive. The intention is to explore watchmaking from different perspectives without limiting the platform to a specific group of manufacturers.

---

## ✨ Features

### Currently Implemented

- Structured article categories for organizing watch-related content.
- Navigation system for exploring the website.
- Responsive layouts designed for different screen sizes.
- Reusable UI components.
- Separated helper functions and rendering components.
- Dedicated styling through Tailwind CSS and CSS Modules.
- Global styling and shared visual foundations.
- Deployed application hosted on Vercel.

### Planned Features

The project is actively evolving, with several ideas planned for future development:

- [ ] **User Accounts:** Registration and authentication, allowing visitors to create personal accounts.
- [ ] **Favorite Watches:** Save and manage favorite watches in a personal collection.
- [ ] **Watch Discovery:** Explore watches, brands, and models through dedicated discovery features.
- [ ] **Find My Watch:** A feature designed to help users discover watches that match their preferences and interests.
- [ ] **User Comments:** Allow registered users to share opinions and discuss articles.
- [ ] **Community Discussions:** Introduce a community-oriented space, potentially including forum functionality.
- [ ] **Brand Exploration:** Dedicated brand pages and ways to explore different watchmakers.
- [ ] **Expanded Editorial Content:** Continuously grow the library of articles, reviews, guides, and technical resources.

> **Note:** Planned features represent the project's future direction and are not necessarily available in the current version.

---

## 📸 Screenshots

A visual overview of WristWise.

### Homepage

![WristWise Homepage](./docs/images/homepage.png)

### Article Pages

![WristWise Article Page](./docs/images/article-page.png)

### Responsive Layout

![WristWise Mobile Layout](./docs/images/mobile-view.png)

---

<a id="technologies-used"></a>

## 🛠️ Technologies Used

WristWise is built using a modern JavaScript-based frontend stack.

| Technology                                            | Purpose                                    |
| ----------------------------------------------------- | ------------------------------------------ |
| [Next.js](https://nextjs.org/)                        | React framework and application foundation |
| [React](https://react.dev/)                           | Component-based user interface             |
| JavaScript                                            | Application logic and functionality        |
| [Tailwind CSS](https://tailwindcss.com/)              | Utility-first styling                      |
| CSS Modules                                           | Component-specific styling                 |
| CSS (`globals.css`)                                   | Global styles and shared styling           |
| [Vercel](https://vercel.com/)                         | Application deployment and hosting         |
| [Vercel Analytics](https://vercel.com/docs/analytics) | Website analytics integration              |
| [Resend](https://resend.com/)                         | Email functionality integration            |

### Main Dependencies

The project's current dependencies include:

- `next`
- `react`
- `react-dom`
- `@vercel/analytics`
- `resend`
- `tailwindcss`
- `eslint`

### Development Tools

- **ESLint:** Code linting and consistency.
- **PostCSS:** CSS processing through the Tailwind CSS integration.
- **npm:** Package and dependency management.

---

<a id="architecture-and-code-organization"></a>

## 🏗️ Architecture and Code Organization

The project follows a modular approach to application development, with dedicated directories for UI-related content, reusable components, and supporting functionality.

An important architectural principle is keeping components primarily responsible for rendering, while reusable helper functions handle supporting logic and operations.

The project also uses a combination of:

- Reusable React components.
- Separated helper functions.
- Organized UI-related directories.
- Tailwind CSS for utility-based styling.
- CSS Modules for additional component-specific styling.
- Global CSS for shared styling and application-wide rules.

The exact directory structure and responsibilities of individual folders will be documented as the architecture develops.

---

## 🚀 Getting Started

Follow these instructions to run WristWise locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (a version compatible with the installed Next.js release).
- npm (included with Node.js).
- [Git](https://git-scm.com/).

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Zdravko93/wristwise_blog.git
   ```

2. Navigate to the project directory:

   ```bash
   cd wristwise_blog
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

### Running Locally

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to:

```text
http://localhost:3000
```

The application should now be accessible locally.

### Available Scripts

| Command         | Description                   |
| --------------- | ----------------------------- |
| `npm run dev`   | Starts the development server |
| `npm run build` | Creates a production build    |
| `npm run start` | Starts the production server  |
| `npm run lint`  | Runs ESLint                   |

---

## 🌐 Deployment

WristWise is deployed and hosted on **[Vercel](https://vercel.com)**.

The application is actively developed, with ongoing improvements and new functionality planned.

**Live Website:** [Visit WristWise](https://wristwisewatch.vercel.app/)

---

## 🚧 Project Status

**WristWise is an active, evolving project.**

The initial version of the website is deployed and already includes its core article categories, navigation system, and responsive layouts.

However, development is far from finished. The project is intended to grow through continuous improvements, additional functionality, expanded content, and potentially more advanced community-oriented features.

The current implementation represents the foundation for a much larger platform.

---

## 🤝 Contributing

Suggestions, ideas, and feedback are always welcome.

As the project evolves, there may be opportunities to contribute to its development, functionality, and editorial direction.

Feel free to open an issue or reach out with suggestions.

---

## 👤 Author

**WristWise** is developed as an independent project and a practical exploration of modern web development, watchmaking, and horology.

- **GitHub:** [Zdravko93](https://github.com/Zdravko93)

---
