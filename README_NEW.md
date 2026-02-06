# PrimeWayHoldings - Modern Investment Website

A modern, responsive React-based website for PrimeWayHoldings - a premier investment and wealth management firm.

## 🎨 Features

- **Modern React Architecture** - Built with React 19 and TypeScript
- **React Router** - Multi-page navigation with smooth routing
- **Responsive Design** - Fully responsive on mobile, tablet, and desktop
- **Eye-catching UI** - Professional gradient designs with smooth animations
- **Vite Build Tool** - Fast development and production builds
- **Component-based** - Reusable, maintainable component structure

## 📄 Pages

### Home (`/`)
- Stunning hero section with animated elements
- Services overview with 6 key service cards
- Call-to-action section
- Scroll animations and interactive elements

### About (`/about`)
- Company information and mission
- Team member profiles
- Company values and statistics
- About section with key metrics

### Services (`/services`)
- Detailed service descriptions
- 6 specialized financial services
- Service process workflow (5 steps)
- Transparent pricing plans
- Feature comparisons

### Contact (`/contact`)
- Contact information and business hours
- Professional contact form with validation
- Live form submission handling
- Frequently Asked Questions section

## 🛠️ Tech Stack

- **Framework**: React 19.2.0
- **Language**: TypeScript 5.9.3
- **Build Tool**: Vite 7.2.4
- **Routing**: React Router DOM 6.x
- **Styling**: CSS3 with custom properties and animations
- **Icons**: Font Awesome 6.4.0

## 📦 Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Navigation header with mobile menu
│   ├── Footer.tsx          # Footer with links and contact info
│   ├── Hero.tsx            # Hero section component
│   ├── Services.tsx        # Services grid component
│   └── CTA.tsx             # Call-to-action component
├── pages/
│   ├── Home.tsx            # Home page
│   ├── About.tsx           # About page with team and values
│   ├── Services.tsx        # Services page with detailed info
│   └── Contact.tsx         # Contact page with form
├── styles/
│   ├── Global.css          # Global styles and animations
│   ├── Header.css          # Header/Navigation styles
│   ├── Footer.css          # Footer styles
│   ├── Hero.css            # Hero section styles
│   ├── Services.css        # Services component styles
│   ├── CTA.css             # CTA section styles
│   └── Pages.css           # All page-specific styles
├── App.tsx                 # Main App component with routing
└── main.tsx                # React entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16.0 or higher
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd primewayholdings
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Building for Production

Build the project:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 🎨 Color Scheme

- **Primary Blue**: `#0066ff`
- **Secondary Cyan**: `#00d4ff`
- **Tertiary Purple**: `#6c5ce7`
- **Dark Background**: `#0f3460`
- **Light Background**: `#f8f9fa`

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## ✨ Key Features

### Animations
- Fade-in animations on scroll
- Floating card animation in hero section
- Smooth button hover effects
- Bounce effect on scroll indicator

### Interactive Elements
- Mobile hamburger menu with smooth transitions
- Hover effects on service and team cards
- Form validation and submission feedback
- Smooth scroll navigation between sections

### Accessibility
- Semantic HTML structure
- Keyboard navigation support
- Focus states for interactive elements
- ARIA labels where appropriate

## 📄 Contact Form

The contact form includes:
- Name, email, phone fields
- Subject dropdown
- Message textarea
- Form validation
- Success message on submission

## 🔍 SEO Optimization

- Semantic HTML
- Meta tags ready (add to index.html)
- Optimized images and assets
- Fast loading times with Vite

## 📝 Customization

### Adding New Pages

1. Create a new component in `src/pages/`
2. Define the page layout and content
3. Add corresponding styles in `src/styles/`
4. Import and add route in `App.tsx`:

```tsx
<Route path="/your-page" element={<YourPage />} />
```

### Modifying Colors

Edit the CSS variables in `src/styles/Global.css`:

```css
:root {
  --primary-color: #0066ff;
  --secondary-color: #00d4ff;
  /* ... other variables ... */
}
```

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 is in use, Vite will automatically use the next available port.

### Build Errors
- Clear `node_modules` and reinstall: `npm install`
- Clear Vite cache: `rm -rf .vite`

## 📞 Support

For questions or issues, please contact:
- Email: info@primewayholdings.com
- Phone: +1 (555) 123-4567

## 📄 License

This project is proprietary software for PrimeWayHoldings.

## 🙏 Credits

Built with React, Vite, and modern web technologies.
