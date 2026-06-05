import { useState, useEffect } from 'react'

function App() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/products')
      const data = await res.json()
      setProducts(data)
    } catch (error) {
      console.error("Error fetching products", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!search.trim()) {
      return fetchProducts()
    }
    setLoading(true)
    try {
      const res = await fetch(`/api/products/search?keyword=${search}`)
      const data = await res.json()
      setProducts(data)
    } catch (error) {
      console.error("Error searching products", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen p-8">
      <header className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
            NexusTech
          </h1>
          <p className="text-slate-400 mt-2">Premium E-Commerce Experience</p>
        </div>
        
        <form onSubmit={handleSearch} className="relative w-full md:w-96">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-slate-800/50 border border-slate-700 text-white rounded-full py-3 px-6 pr-12 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all backdrop-blur-sm"
          />
          <button type="submit" className="absolute right-2 top-2 p-2 bg-indigo-600 rounded-full hover:bg-indigo-500 transition-colors">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </form>
      </header>

      <main className="max-w-7xl mx-auto">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map(product => (
              <div key={product.id} className="glass-card flex flex-col">
                <div className="h-48 overflow-hidden relative bg-slate-800">
                  {product.imageName ? (
                    <img 
                      src={`/api/product/${product.id}/image`} 
                      alt={product.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500">
                      No Image
                    </div>
                  )}
                  <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-sm font-semibold text-white">
                    ${product.price}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl font-bold text-white leading-tight">{product.name}</h2>
                  </div>
                  <p className="text-sm text-indigo-400 font-medium mb-4">{product.brand}</p>
                  <p className="text-slate-400 text-sm mb-6 line-clamp-2 flex-grow">{product.description}</p>
                  
                  <div className="flex justify-between items-center mt-auto">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${product.productAvailable ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                      {product.productAvailable ? 'In Stock' : 'Out of Stock'}
                    </span>
                    <button className="btn-primary text-sm" disabled={!product.productAvailable}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-slate-500 text-6xl mb-4">📦</div>
            <h3 className="text-2xl font-medium text-slate-300">No products found</h3>
            <p className="text-slate-500 mt-2">Try adjusting your search criteria</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
