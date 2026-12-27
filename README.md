# Bundle Builder

A multi-step product bundle builder with a live review panel. Built with React 19, TypeScript, Zustand and Tailwind CSS 4.

![Desktop view](./image.png)

<img src="./image-phone.png" alt="Mobile view" width="300">

## Features

- Accordion steps with product variants and quantity controls
- Live review panel with totals, compare-at prices and savings
- "Save my system for later" keeps the bundle in the browser
- Responsive layout

## Run it

The products come from a mock API, so run two terminals:

```bash
npm install
npm run server   # mock API (json-server) on port 3000
npm run dev      # the app
```

| Script | What it does |
| --- | --- |
| `npm run build` | Type-check and production build |
| `npm test` | Unit tests (Vitest) |
| `npm run lint` | ESLint |

## Design decisions

- **Zustand for state.** The builder and the review panel sit in separate parts of the layout and read the same cart. Zustand shares it without prop drilling or a context provider.
- **One line per variant.** A cart line is identified by `productId` and `variantId`, so red and blue versions of a camera are counted separately.
- **Saving is explicit.** The bundle is stored only when the user asks. Damaged saved data falls back to the default bundle.
- **Tested logic.** Totals and cart rules live outside the components and have unit tests.

## Not included

Checkout is a placeholder button. Loading and error states are plain text.
