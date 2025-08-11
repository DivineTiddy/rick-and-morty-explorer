# Rick & Morty Explorer

Browse and view characters from the Rick and Morty API.

## 🚀 How to run locally

```bash
git clone https://github.com/DivineTiddy/rick-and-morty-explorer.git
cd rick-and-morty-explorer
npm install
npm run dev

App will be available at [http://localhost:3000](http://localhost:3000).

## 🛠 Architecture & Trade-offs
- **Next.js App Router** — file-based routing, fast navigation.
- **React Query** — caching, background refetch, loading/error state management.
- **TailwindCSS** — rapid styling and dark mode support.
- **Accessible UI** — semantic HTML, keyboard-friendly components.

**Trade-offs:**
- Used client-side fetching for faster build, but SSR could improve SEO.
- Favorites (if implemented) use localStorage — simple but device-specific.
- Episode details not fully fetched to save time.


