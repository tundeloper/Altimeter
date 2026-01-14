# Altimeter

A modern web application built with **Next.js** and **Tailwind CSS** featuring custom color variables from Tailwind's color palette.

## Features

- ⚡ **Next.js 16** with App Router
- 🎨 **Tailwind CSS v4** with custom color variables
- 🌗 **Dark mode** support with automatic theme detection
- 📱 **Responsive design** for all screen sizes
- 🎯 **TypeScript** for type safety
- ✨ **Modern UI components** showcasing color usage

## Custom Color Variables

The project uses Tailwind CSS color variables defined in `src/app/globals.css`:

- `--primary`: Blue palette (blue-500/blue-400)
- `--secondary`: Violet palette (violet-500/violet-400)
- `--accent`: Pink palette (pink-500/pink-400)
- `--success`: Emerald palette (emerald-500/emerald-400)
- `--warning`: Amber palette (amber-500/amber-400)
- `--danger`: Red palette (red-500/red-400)
- `--info`: Cyan palette (cyan-500/cyan-400)

All colors automatically adjust for dark mode to maintain proper contrast and readability.

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Usage

### Using Custom Colors

The custom color variables can be used in your Tailwind classes:

```tsx
// Background colors
<div className="bg-primary">Primary background</div>
<div className="bg-secondary">Secondary background</div>

// Text colors
<p className="text-success">Success message</p>
<p className="text-danger">Error message</p>

// Border colors
<div className="border border-info">Info border</div>
```

### Modifying Colors

To customize the color palette, edit the CSS variables in `src/app/globals.css`:

```css
:root {
  --primary: #3b82f6;    /* Change to your preferred color */
  --secondary: #8b5cf6;
  /* ... other colors */
}
```

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Project Structure

```
Altimeter/
├── src/
│   └── app/
│       ├── globals.css       # Tailwind CSS and color variables
│       ├── layout.tsx        # Root layout
│       └── page.tsx          # Home page with color demos
├── public/                   # Static assets
├── package.json
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Technologies

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- [React](https://react.dev/) - UI library

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## License

MIT
