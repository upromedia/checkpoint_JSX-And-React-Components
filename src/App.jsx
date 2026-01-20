import ProductCards from "./components/ProductCards";
import product from "./data/product";

function App() {
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-200 py-10">
      
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Our Products
          </h1>
          <p className="mt-2 text-gray-600">
            Discover our latest collection
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {product.map((product) => (
            <ProductCards key={product.id} product={product} />
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;