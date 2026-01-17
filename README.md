# Turbo UI Library

A reusable UI component library with Tailwind CSS styling for the Turbo brand identity. This library provides consistent, accessible, and themeable React components.

## Installation

This package is published to GitHub Packages. To install it, you'll need to configure npm to authenticate with GitHub Packages.

### 1. Configure npm authentication

Create or edit `~/.npmrc` and add:

```
@your-org:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

Or add an `.npmrc` file to your project root:

```
@your-org:registry=https://npm.pkg.github.com
```

Then authenticate using a GitHub Personal Access Token with `read:packages` permission.

### 2. Install the package

```bash
npm install @your-org/turbo-ui
```

**Note:** Replace `@your-org` with your actual GitHub organization or username.

## Usage

### Basic Setup

1. **Import the CSS styles:**

```tsx
import '@your-org/turbo-ui/styles'
```

Or import individual CSS files:

```tsx
import '@your-org/turbo-ui/styles/index.css'
```

2. **Configure Tailwind CSS:**

In your `tailwind.config.js`, extend the library's Tailwind config:

```js
import turboTailwindConfig from '@your-org/turbo-ui/tailwind'

export default {
  // ... your config
  ...turboTailwindConfig,
  // Or extend it:
  theme: {
    extend: {
      ...turboTailwindConfig.theme.extend,
    },
  },
}
```

### Using Components

```tsx
import { Button, Input, Table, Search } from '@your-org/turbo-ui'

function App() {
  return (
    <div>
      <Button variant="primary">Click me</Button>
      <Input placeholder="Enter text..." />
      <Search placeholder="Search..." onSearch={(query) => console.log(query)} />
    </div>
  )
}
```

### Theme Support

The library includes a built-in theme store using Zustand. Components automatically respect the light/dark theme.

```tsx
import { useThemeStore } from '@your-org/turbo-ui'

function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore()
  
  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  )
}
```

Make sure to apply theme classes to your root element:

```tsx
import { useEffect } from 'react'
import { useThemeStore } from '@your-org/turbo-ui'

function App() {
  const { theme } = useThemeStore()
  
  useEffect(() => {
    document.documentElement.className = `theme-${theme}`
  }, [theme])
  
  return <YourApp />
}
```

## Available Components

### UI Components

- **Button** - Multiple variants (primary, ghost, secondary, default)
- **Input** - Text input with various sizes and variants
- **Table** - Full-featured data table with sorting, pagination, and filtering
- **Modal** - Dialog/modal component
- **Checkbox** - Checkbox input component
- **Tabs** - Tab navigation component
- **FilterSelect** - Dropdown filter selector
- **TimeFilter** - Date range picker with presets
- **AudioPlayer** - Audio playback component
- **RefreshButton** - Button with refresh icon
- **TextArea** - Multi-line text input

### Common Components

- **Search** - Search input with dropdown suggestions
- **Tooltip** - Tooltip component

## Hooks

The library exports several useful hooks:

```tsx
import { 
  useClickOutside, 
  useDebounce, 
  useDebounceSearch,
  useMediaQuery,
  useIsMobile,
  useLocalStorage 
} from '@your-org/turbo-ui'
```

## Utilities

Utility functions are also available:

```tsx
import { cn, formatDate, formatCurrency, formatDuration } from '@your-org/turbo-ui'
```

## TypeScript

The library is written in TypeScript and includes full type definitions. All types are exported for your use:

```tsx
import type { ButtonProps, TableProps, SearchItem } from '@your-org/turbo-ui'
```

## Development

### Building the Package

```bash
npm run build
```

This generates:
- `dist/index.js` - CommonJS bundle
- `dist/index.esm.js` - ES Module bundle
- `dist/index.d.ts` - TypeScript declarations

### Publishing to GitHub Packages

1. Ensure you're authenticated:

```bash
npm login --registry=https://npm.pkg.github.com
```

2. Update the version in `package.json`

3. Publish:

```bash
npm publish
```

## Requirements

### Peer Dependencies

- React ^18.0.0 || ^19.0.0
- React-DOM ^18.0.0 || ^19.0.0

### Runtime Dependencies

The library includes these dependencies (automatically installed):

- `zustand` - State management for theme
- `clsx` & `tailwind-merge` - Class name utilities
- `@tanstack/react-table` - Table functionality
- `react-day-picker` - Date picker
- `dayjs` - Date utilities
- `react-tooltip` - Tooltip functionality

## License

MIT

## Support

For issues and questions, please open an issue in the GitHub repository.