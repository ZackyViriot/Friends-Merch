# Friends Merchandise Store

A React + TypeScript + TailwindCSS website for Friends TV show merchandise, designed for Shopify integration.

## Features

- 🎨 **Friends-themed Design**: Authentic color scheme and fonts
- 📱 **Responsive Layout**: Mobile-first design approach
- ✨ **Animations**: Smooth transitions and hover effects
- 🛒 **Product Showcase**: Interactive product cards with categories
- 🎪 **Hero Section**: Eye-catching landing area with themed elements
- 📝 **TypeScript**: Type-safe development experience

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

3. **Build for production**:
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Landing hero section
│   ├── ProductCard.tsx # Individual product display
│   ├── ProductGrid.tsx # Product listing grid
│   ├── FeaturesSection.tsx # Features showcase
│   └── Footer.tsx      # Site footer
├── types/              # TypeScript type definitions
├── assets/             # Static assets (images, etc.)
└── pages/              # Page components
```

## Shopify Integration

This project is structured to be easily integrated with Shopify:

- Product data structure matches Shopify's format
- Components are modular and can be adapted to Shopify's Liquid templating
- TailwindCSS classes can be compiled and included in Shopify themes
- TypeScript interfaces align with Shopify's product schema

## Friends Themes

The site includes several Friends-themed product categories:
- **Central Perk**: Coffee shop themed items
- **Lobster**: "You're my lobster" romance items  
- **Pivot**: Ross's moving day references
- **Smelly Cat**: Phoebe's iconic song merchandise
- **How You Doin'?**: Joey's pickup line items

## Color Scheme

- **Friends Yellow**: `#FFD700` - Primary brand color
- **Friends Orange**: `#FF4500` - Accent color
- **Friends Purple**: `#800080` - Text and buttons
- **Friends Blue**: `#4169E1` - Links and highlights
- **Friends Green**: `#32CD32` - Success states
- **Friends Red**: `#DC143C` - Hover states

## Development Notes

- Uses Create React App with TypeScript template
- TailwindCSS configured with custom Friends theme
- Responsive design with mobile-first approach
- Placeholder images used (replace with actual product photos)
- Ready for cart functionality implementation

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - One-way operation to customize build config

---

*"Could this BE any more awesome?"* 😄
