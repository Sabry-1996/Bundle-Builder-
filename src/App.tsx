import { Accordion } from './components/builder/Accordion';
import { ReviewPanel } from './components/cart/ReviewPanel';
import { useProducts } from './hooks/useProducts';

function App() {
  const { steps, loading, error } = useProducts();

  if (loading) {
    return <div className="text-center py-10">Loading products...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">Error loading products: {error}</div>;
  }

  return (
    <main className="min-h-screen md:py-4 bg-white">
      <div className="container mx-auto max-w-7xl">
        <header className="mb-4 text-center lg:text-left">
          <h1 className="text-3xl font-bold">Build Your System</h1>
        </header>

        <div className="flex flex-col lg:flex-row gap-7">
          <section className="flex-1">
            <Accordion steps={steps} />
          </section>

          <aside className="lg:w-[400px]">
            <div className="sticky top-8">
              <ReviewPanel steps={steps} />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default App;