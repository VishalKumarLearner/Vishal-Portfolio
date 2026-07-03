# Contributing Guide

Thank you for your interest in improving this portfolio website!

## Development Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Make your changes
5. Test thoroughly
6. Submit a pull request

## Code Style

- Use ES6+ JavaScript features
- Follow React best practices
- Use Tailwind CSS for styling
- Use Framer Motion for animations
- Keep components modular and reusable
- Add comments for complex logic

## Component Structure

```jsx
import React from 'react'
import { motion } from 'framer-motion'

const ComponentName = () => {
  // State and hooks

  // Functions

  // Return JSX
  return (
    <section>
      {/* Component content */}
    </section>
  )
}

export default ComponentName
```

## Commit Messages

Use clear, descriptive commit messages:
- `feat: Add new feature`
- `fix: Fix bug in component`
- `style: Update styling`
- `refactor: Refactor code`
- `docs: Update documentation`

## Testing

Before submitting:
1. Test on multiple screen sizes
2. Check all animations work smoothly
3. Verify all links and buttons function
4. Test contact form
5. Check browser console for errors

## Pull Request Process

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit pull request with description

Thank you for contributing! 🚀
