## Application 

- The application should be a PWA that resemble a tiktok/reels feed of cards
- The cards should be of various types, e.g. static image, text, video, a timer
- Navigation: Vertical scrolling with touch/swipe gestures and arrow keys
- Cards are full-screen (100vh) and transition smoothly between each other

## Tech Stack Requirements

- PWA application which uses Typescript, Svelte
- Should use Prettier, ESLint integrated into the build system (pnpm)
- Uses Vite as build tool with vite-plugin-pwa for PWA functionality
- Project uses ES modules (type: "module" in package.json)

## Project Structure

```
src/
├── components/
│   ├── cards/           # Individual card type components
│   │   ├── TextCard.svelte
│   │   ├── ImageCard.svelte
│   │   ├── TimerCard.svelte
│   │   └── (VideoCard.svelte - not implemented)
│   ├── Card.svelte      # Main card wrapper/router
│   └── Feed.svelte      # Main feed container with navigation
├── lib/
│   └── types.ts         # TypeScript type definitions
├── App.svelte           # Root app component
├── app.css              # Global styles
└── main.ts              # Entry point
```

## Available Commands

- `pnpm run dev` - Start development server (runs on http://localhost:5173 by default)
- `pnpm run build` - Build for production
- `pnpm run preview` - Preview production build
- `pnpm run lint` - Run ESLint
- `pnpm run lint:fix` - Fix ESLint issues automatically  
- `pnpm run format` - Format code with Prettier
- `pnpm run check` - Run TypeScript and Svelte checks

## Implementation Notes

- Cards use absolute positioning with CSS transforms for smooth transitions
- Touch navigation implemented with touchstart/touchend events
- Keyboard navigation with arrow up/down keys
- Each card type is a separate component in src/components/cards/
- Card data type defined in src/lib/types.ts with support for different card types
- TimerCard uses proper TypeScript types (ReturnType<typeof setInterval>) for intervals
- ESLint configured with browser globals for DOM APIs and timer functions
- PWA manifest configured with SVG icons for scalability

## Development Patterns & Best Practices

- Choose the simplest solution that meets requirements
- Avoid code duplication; reuse existing functionality
- Only implement explicitly requested or fully understood changes
- Follow existing code patterns, naming and file-layout patterns; if you must diverge, document why
- Implement appropriate logging levels (debug, info, error)
- Implement robust error handling for production reliability
- Follow input validation and data protection practices; throw early and surface actionable errors
- Optimize critical code sections when necessary
- Add libraries only when essential
- Keep documentation up-to-date for complex logic and features