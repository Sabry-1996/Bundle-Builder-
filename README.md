# Bundle Builder 🚀

A working React prototype of a multi-step bundle builder with a live review panel, matching the specific design and behavior requirements outlined for this take-home project.

### 📸 Screenshots
<div align="center">
  <img src="./image.png" alt="Desktop View" width="800">
  <br>
  <em>Desktop View</em>
</div>
<br>
<div align="center">
  <img src="./image-phone.png" alt="Mobile View" width="300">
  <br>
  <em>Mobile View</em>
</div>

## 🚀 How to Run the Project
Because this application uses a mock backend JSON database, two terminal instances must be running simultaneously to view the complete experience.

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run the Database Server (JSON Server):**
   In one terminal, start the backend database to serve the products mock API on port 3000:
   ```bash
   npm run server
   ```

3. **Run the Frontend App:**
   In a second terminal, start the Vite development server:
   ```bash
   npm run dev
   ```

## 🛠️ Design Decisions
*   **State Management (Zustand)**: Chose Zustand for state management over Context APIs because of its lightweight nature and frictionless approach to reactive bindings. The cart logic spans two separate layout pillars (the builder vs the cart), so Zustand easily synchronizes these components without excessive re-renders. 
*   **Variant Handling**: Instead of treating variants as deeply nested state, cart items are mapped simply via a composite key mentality (`productId` + `variantId`). This effectively registers each variant iteration (e.g. Red vs Blue) individually as requested, while keeping the calculation reducers `O(N)` straightforward.
*   **Data Driven Approach**: The configuration is sourced dynamically locally. Pre-seeded values precisely replicate the required default visual state (Sensors, SD, Cam Plus populated in the review panel by default).
*   **Responsive Layout (`TailwindCSS`)**: Adopted mostly standard flex and grid classes to respect the structural exactness of Figma. A custom edge-case grid was written specifically to handle floating singular odd-items on a 2-column flexbox without breaking left/right harmony.

## ⚖️ Tradeoffs
*   **Explicit vs Auto Persistence**: The prompt highlighted that pressing "Save my system for later" should persist the state. I opted for a literal interpretation — disabling Zustand's auto-syncing `persist` middleware, and binding standard local-storage saving specifically to when the user *initiates* the save. This prevents polluting the save state prematurely before a user decides to keep it.
*   **Optimized Reacting**: Currently, `ReviewPanel` dynamically computes total aggregations inside the functional component. For a larger ecommerce app, I would wrap `total` and `compareTotal` inside `useMemo` hooks, but for the scale of this array, the native Javascript parsing is fast enough.

## 🚧 What Was Left Out / Potential Enhancements
*   **Checkout & Backend Simulation**: The `Checkout` button merely acts as a dummy placeholder because generating proper checkout routing and gateway mapping was out-of-scope for the frontend UI test structure.
*   **Skeleton Loaders / Spinners**: Simple loading and error screens exist in the `App.tsx` fallback UI. In a production state, I would swap these with gray-box Tailwind pulse skeletons mirroring the `ProductCard` geometry for a higher-end perceived loading interaction.
*   **Accessibility (a11y)**: Focus rings, ARIA-labels, and specific keyboard traverse capabilities could be greatly enhanced. Currently, the accessibility heavily relies on standard compliant HTML outputs instead of manually structured ARIA bindings.
