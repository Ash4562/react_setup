
import { useParams, Link } from "react-router-dom";

function ProductDetails() {

  // URL se product ID lena
  const { id } = useParams();
  console.log("id",id);


  // Products data
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1999,
      category: "Electronics",
      description: "Enjoy high-quality sound with comfortable wireless headphones.",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"  
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      category: "Electronics",
      description: "Track your daily activities with this stylish smart watch.",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
    },
    {
      id: 3,
      name: "Sneaker",
      price: 1499,
      category: "Fashion",
      description: "Comfortable sneakers for your everyday style.",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
    },
    // {
    //   id: 4,
    //   name: "Backpack",
    //   price: 999,
    //   category: "Accessories",
    //   description: "A spacious backpack for travel and everyday use.",
    //   image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700"
    // }
  ];

  // ID ke according product find karna
  const product = products.find(
    (item) => item.id === Number(id)
  );

  // Product nahi mila
  if (!product) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold">
          Product Not Found
        </h1>

        <Link to="/products" className="text-blue-600 mt-4 inline-block">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* Product Image  */}

        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[450px] object-cover rounded-2xl"
          />
        </div>

        {/* Product Information */}

        <div className="flex flex-col justify-center">

          <p className="text-blue-600 font-semibold mb-3">
            {product.category}
          </p>

          <h1 className="text-4xl font-bold text-gray-800">
            {product.name}
          </h1>

          <p className="text-3xl font-bold text-blue-600 mt-5">
            ₹{product.price}
          </p>

          <p className="text-gray-600 leading-7 mt-5">
            {product.description}
          </p>

    

          <p className="text-gray-500 text-sm mt-6">
            Free Delivery | Secure Shopping
          </p>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;
