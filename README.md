# EightyEight

Svelte 5 + SvelteKit + mdsvex project with a minimal chatbot-style UI.

## Tech Stack

- **Svelte 5** - Using runes (`$state()`, `$props()`)
- **SvelteKit** - Full-stack framework
- **mdsvex** - Markdown support for Svelte
- **Tailwind CSS v4** - Utility-first CSS framework
- **TypeScript** - Type safety

## Svelte 5 Notes

### Runes

```svelte
<script lang="ts">
  // State
  let count = $state(0);
  
  // Props
  let { name = 'World' } = $props();
  
  // Derived
  let double = $derived(count * 2);
  
  // Effects
  $effect(() => {
    console.log('count changed:', count);
  });
</script>
```

### `$app/state` vs `$app/stores`

In Svelte 5, use `$app/state` instead of `$app/stores`:

```svelte
<script lang="ts">
  import { page } from '$app/state';
  
  // Access directly without $ prefix
  const isActive = page.url.pathname === '/';
</script>

<a href="/" class:active={page.url.pathname === '/'}>Home</a>
```

**Don't use:** `{$page.url}` (Svelte 4 store syntax)  
**Use:** `{page.url}` (Svelte 5 rune syntax)

## Project Structure

```
src/
├── lib/
│   ├── components/
│   │   ├── Navbar.svelte
│   │   └── SideMenu.svelte
│   ├── posts/
│   │   └── ai.md
│   └── prompts/
│       ├── code-review.md
│       ├── debug-error.md
│       └── ...
├── routes/
│   ├── +layout.svelte
│   ├── +page.svelte
│   ├── blog/
│   ├── prompts/
│   └── api/
```

## Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

## Features

### Prompts
Copy-ready prompts for AI assistants. Navigate to `/prompts` to:
- Browse all prompts
- Search by keyword or tag
- Filter by category (Development, Writing, Learning, etc.)
- Click to view full prompt
- Copy prompt with one click

### Blog
mdsvex-powered blog with frontmatter support.

### UI Components
- **SideMenu** - Collapsible sections for navigation
- **Navbar** - Top navigation with logo and quick links

## Adding Prompts

Create `.md` files in `src/lib/prompts/`:

```markdown
---
title: 'My Prompt'
category: 'Development'
description: 'What this prompt does'
tags: ['code', 'review']
---

Your prompt template here with [placeholders] for user input.
```

## Adding Blog Posts

Create `.md` files in `src/lib/posts/`:

```markdown
---
title: 'My Post'
date: '2026-04-01'
author: 'Your Name'
description: 'Post description'
tags: ['tag1', 'tag2']
---

# Content here
```
