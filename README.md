# SPYLT Clone

A modern, animated clone of the SPYLT energy drink website built with React, Tailwind CSS, and GSAP animations.

## 🚀 Live Demo

[View Live Demo](#) <!-- Add your deployed URL here -->

## 📸 Screenshots

<!-- Add screenshots of your clone here -->

## 🛠️ Built With

- **React** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **GSAP** - Professional-grade animation library
- **SplitText** - GSAP plugin for text animations
- **Vite** - Build tool and development server

## ✨ Features

- 🎯 Pixel-perfect recreation of the original SPYLT website
- 🎨 Smooth GSAP animations and transitions
- 📱 Fully responsive design
- ⚡ Fast loading with Vite
- 🎭 Interactive hover effects and micro-animations
- 🔤 Advanced text animations using SplitText
- 🎪 Hero section with dynamic content animations

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository

```bash
git clone https://github.com/ahadsheikh1814/spylt-clone
cd spylt-clone
```

2. Install dependencies

```bash
npm install
# or
yarn install
```

3. Start the development server

```bash
npm run dev
# or
yarn dev
```

4. Open your browser and visit `http://localhost:5173`

## 📁 Project Structure

```
spylt-clone/
├── public/
│   ├── images/
│   │   ├── static-img.png
│   │   └── ...
│   └── index.html
├── src/
│   ├── components/
│   │   ├── HeroSection.jsx
│   │   ├── Navigation.jsx
│   │   └── ...
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎨 Key Components

### HeroSection

- Animated hero title with character-by-character reveals
- Smooth fade-in animations for content blocks
- Responsive image positioning

### Navigation

- Smooth scroll navigation
- Mobile-responsive hamburger menu
- GSAP-powered menu transitions

## ⚙️ Configuration

### Tailwind CSS

Custom configuration includes:

- Brand color palette matching SPYLT's design
- Custom font families
- Extended spacing and sizing utilities

### GSAP Setup

```javascript
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);
```

## 🎯 Animation Features

- **Text Reveals**: Character-by-character text animations
- **Scroll Triggers**: Elements animate on scroll
- **Hover Effects**: Interactive button and card animations
- **Page Transitions**: Smooth navigation between sections
- **Loading Animations**: Progressive content reveals

## 🔧 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📱 Responsive Design

The clone is fully responsive and optimized for:

- 📱 Mobile devices (320px+)
- 📟 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1440px+)

## 🎨 Color Palette and fonts

```css
/* Brand Colors */
--color-black: #222123;
--color-main-bg: #232224;
--color-white: #ffffff;
--color-dark-brown: #523122;
--color-mid-brown: #a26833;
--color-light-brown: #e3a458;
--color-red-brown: #7f3b2d;
--color-yellow-brown: #a26833;
--color-milk-yellow: #e3d3bc;
--color-red: #a02128;
--color-milk: #faeade;
/* Brand Fonts */
--font-sans: "Antonio", sans-serif;
--font-paragraph: "ProximaNova, sans-serif";
```

## 📦 Dependencies

### Core Dependencies

- `react`: ^18.2.0
- `react-dom`: ^18.2.0
- `gsap`: ^3.12.2
- `@gsap/react`: ^2.0.2

### Dev Dependencies

- `@vitejs/plugin-react`: ^4.0.3
- `tailwindcss`: ^3.3.0
- `autoprefixer`: ^10.4.14
- `postcss`: ^8.4.24

## 🚧 Development Notes

### GSAP License

This project uses GSAP's SplitText plugin, which requires a commercial license for production use. Make sure to:

1. Purchase appropriate GSAP license
2. Replace with free alternatives if needed
3. Check licensing requirements before deployment

### Performance Optimization

- Images are optimized for web
- GSAP animations use hardware acceleration
- Components are lazy-loaded where appropriate

## 📝 Todo

- [ ] Add product showcase section
- [ ] Implement shopping cart functionality
- [ ] Add contact form
- [ ] Optimize for better Lighthouse scores
- [ ] Add unit tests
- [ ] Implement dark mode toggle

## 🙏 Acknowledgments

- Original design by [SPYLT](https://www.spylt.com/)
- GSAP animation library by GreenSock
- React team for the amazing framework
- Tailwind CSS for the utility-first approach

## 📞 Contact

Your Name - [@AhadSheikh1814\_](https://x.com/AhadSheikh1814_) - x.com

Project Link: [https://github.com/ahadsheikh1814/spylt-clone](https://github.com/ahadsheikh1814/spylt-clone)

---

⭐ **Star this repository if you found it helpful!** ⭐
