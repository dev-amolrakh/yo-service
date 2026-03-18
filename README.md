# YoServices - Professional Software Solutions

A modern, minimalist service page built with Next.js and Tailwind CSS. Showcase your software development services including production websites, college projects, robotics, and custom software solutions.

## Features

- **Modern Design**: Clean, minimalist interface with smooth transitions
- **Responsive Layout**: Works perfectly on mobile, tablet, and desktop
- **Service Showcase**: Displays 4 main service categories with features
- **Contact Form**: Built-in contact section with email and phone details
- **Fast Performance**: Optimized with Next.js and Turbopack
- **SEO Ready**: Production-ready configuration

## Services Included

1. **Production Website** - Professional websites for business
2. **College Projects** - Academic projects with modern technology
3. **Robotics Projects** - IoT and robotics solutions
4. **Software Development** - Custom software solutions

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Main service page
│   ├── layout.tsx        # Root layout
│   ├── globals.css       # Global styles
│   └── favicon.ico       # Favicon
└── ...
```

## Customization

### Update Company Info

Edit the contact details in `src/app/page.tsx`:

- Company name (currently "YoServices")
- Email and phone
- Business hours

### Modify Services

Update the `services` array in `src/app/page.tsx` to add/remove services or change descriptions.

### Change Colors

Update Tailwind color classes in the components (use `bg-indigo-600` or customize in `tailwind.config.ts`)

## Building for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **lucide-react** - Icons
- **Turbopack** - Fast bundling

## Deployment

Deploy to Vercel, Netlify, or any Node.js hosting:

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Build Output

```bash
npm run build
# Creates .next folder ready for deployment
```

## License

MIT License - Feel free to use this project for your business needs.

---

**Note**: Update the company name, colors, and contact information to match your business before deploying.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
