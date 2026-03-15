import ProductCard from "./components/ProductCard"
import "./index.css"

function App() {

const products = [

  {
    id: 1,
    name: "Wireless Headphones",
    price: "₹1999",
    category: "Electronics",
    image: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg"
  },

  {
    id: 2,
    name: "Smart Watch",
    price: "₹2999",
    category: "Gadgets",
    image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg"},

  {
    id: 3,
    name: "Running Shoes",
    price: "₹2499",
    category: "Fashion",
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg" }

]

  return (
    <div>

      <h1 className="heading">Our Products</h1>

      <div className="container">

        {products.map((product) => (

          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
            image={product.image}
          />

        ))}

      </div>

    </div>
  )
}

export default App