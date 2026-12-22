











import { Link } from "react-router-dom";

function Demo() {

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1999,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
      id: 3,
      name: "Sneakers",
      price: 1499,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
      id: 4,
      name: "Backpack",
      price: 999,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
  ];

  return (
    <div className="bg-red- min-h-screen">

      {/* Hero Section */}

      <section className="max-w-7xl mx-auto px-6 py-10">

        <div className="bg-gradient-to-r from-blue-900 to-blue-500 rounded-2xl p-10 md:p-16 text-white">

          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Discover Your Style
          </h1>

          <p className="text-blue-100 text-lg mb-8">
            Find the best products at amazing prices.
          </p>

          <Link
            to="/products"
            className="inline-block bg-white text-blue-700 px-7 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Shop Now
          </Link>

        </div>

      </section>


      {/* Products Section */}

      <section className="max-w-7xl mx-auto px-6 pb-16">

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-2xl font-bold text-gray-800">
            Popular Products
          </h2>

          <Link
            to="/products"
            className="text-blue-600 font-semibold hover:underline"
          >
            View All
          </Link>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">



          {products.map((product) => (

            <div
              key={product.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden"
            >

              <img
                src={product.image}
                alt={product.name}
                className="w-full h-52 object-cover"
              />

              <div className="p-5">

                <h3 className="text-lg font-semibold text-gray-800">
                  {product.name}
                </h3>

                <p className="text-xl font-bold text-blue-600 mt-2">
                  ₹{product.price}
                </p>

                <Link
                  to={`/product/${product.id}`}
                  className="block text-center bg-blue-600 text-white py-2.5 rounded-lg mt-4 hover:bg-blue-700 transition"
                >
                  View Details
                </Link>

              </div>

            </div>

          ))}

{/* {
  products.map((index)=>(
   <div>
     <h1> index {index.id}</h1>
    <h1> name {index.name}</h1>
    <h1> price {index.price}</h1>
  <img src={index.image} alt={index.name} />
   </div>
  ))
} */}
        </div>

      </section>

    </div>
  );
}

export default Demo;

