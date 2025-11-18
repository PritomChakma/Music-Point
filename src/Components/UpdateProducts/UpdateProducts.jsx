import React, { useState } from 'react';

// Dummy data to simulate fetching an existing product for update
const dummyProduct = {
  id: 101,
  name: 'Fender Player Series Stratocaster',
  category: 'Guitar',
  price: 799.99,
  stock: 15,
  image: 'https://images.unsplash.com/photo-1549488344-f06b12a86847', // Placeholder image URL
  description: 'An iconic guitar with classic feel and modern features, perfect for all genres of music.',
};

const categories = [
  "Guitar",
  "Keyboard",
  "Drums",
  "Violin",
  "Ukulele",
  "Accessories",
];

const UpdateProducts = () => {
  const [loading, setLoading] = useState(false);
  // State to hold the current product data being edited
  const [productData, setProductData] = useState(dummyProduct);

  const handleUpdateProduct = (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const formData = new FormData(form);
    const updatedProduct = Object.fromEntries(formData.entries());

    // Merge the updated data with the ID from the state
    const finalProduct = { ...productData, ...updatedProduct };

    console.log("Updated Product:", finalProduct);

    // Simulate API call delay for updating
    setTimeout(() => {
      setLoading(false);
      alert(`Product ID ${finalProduct.id} Updated Successfully!`);
      // In a real app, you would navigate away or refresh the data here
    }, 1200);
  };
  
  // Handler for input changes to keep the state synchronized
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    // Outer container for padding and background styling
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      
      {/* Form Card: Modern, elevated design (Same as AddProduct) */}
      <div className="
        max-w-4xl w-full mx-auto p-10 
        bg-white 
        shadow-2xl shadow-blue-100/70 
        rounded-2xl 
        border-t-4 border-blue-600 
        transition-shadow duration-300
      ">
        <h2 className="text-4xl font-black text-gray-800 text-center mb-4 tracking-wide">
          Update Inventory <span className="text-blue-600">Item</span>
        </h2>
        <p className="text-center text-gray-500 mb-10 text-sm">
            Editing Product ID: <span className="font-semibold text-blue-600">{productData.id}</span>
        </p>

        <form
          onSubmit={handleUpdateProduct}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6"
        >
          {/* Product Name */}
          <div className="form-control">
            <label className="label font-bold text-gray-700 text-sm mb-1">
              Product Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g., Yamaha P-45 Digital Piano"
              value={productData.name} // Initial value
              onChange={handleChange}
              className="
                input w-full 
                border-gray-300 rounded-lg 
                focus:border-blue-600 focus:ring-1 focus:ring-blue-600 
                transition duration-200 ease-in-out
              "
              required
            />
          </div>

          {/* Category */}
          <div className="form-control">
            <label className="label font-bold text-gray-700 text-sm mb-1">
              Category
            </label>
            <select
              name="category"
              value={productData.category} // Initial value
              onChange={handleChange}
              className="
                select w-full 
                border-gray-300 rounded-lg 
                focus:border-blue-600 focus:ring-1 focus:ring-blue-600 
                appearance-none bg-white 
                transition duration-200 ease-in-out
              "
              required
            >
              <option disabled value="">Select a Category</option>
              {categories.map((cat, idx) => (
                <option key={idx} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div className="form-control">
            <label className="label font-bold text-gray-700 text-sm mb-1">
              Price (USD)
            </label>
            <input
              type="number"
              name="price"
              placeholder="e.g., 499.00"
              min="0"
              step="0.01"
              value={productData.price} // Initial value
              onChange={handleChange}
              className="
                input w-full 
                border-gray-300 rounded-lg 
                focus:border-blue-600 focus:ring-1 focus:ring-blue-600
                transition duration-200 ease-in-out
              "
              required
            />
          </div>

          {/* Stock */}
          <div className="form-control">
            <label className="label font-bold text-gray-700 text-sm mb-1">
              Stock Quantity
            </label>
            <input
              type="number"
              name="stock"
              placeholder="e.g., 25"
              min="1"
              value={productData.stock} // Initial value
              onChange={handleChange}
              className="
                input w-full 
                border-gray-300 rounded-lg 
                focus:border-blue-600 focus:ring-1 focus:ring-blue-600
                transition duration-200 ease-in-out
              "
              required
            />
          </div>

          {/* Image URL */}
          <div className="form-control md:col-span-2">
            <label className="label font-bold text-gray-700 text-sm mb-1">
              Product Image URL
            </label>
            <input
              type="url"
              name="image"
              placeholder="Paste a direct image link (https://...)"
              value={productData.image} // Initial value
              onChange={handleChange}
              className="
                input w-full 
                border-gray-300 rounded-lg 
                focus:border-blue-600 focus:ring-1 focus:ring-blue-600
                transition duration-200 ease-in-out
              "
              required
            />
          </div>

          {/* Description */}
          <div className="form-control md:col-span-2">
            <label className="label font-bold text-gray-700 text-sm mb-1">
              Detailed Description
            </label>
            <textarea
              name="description"
              placeholder="Key features, specifications, and benefits..."
              value={productData.description} // Initial value
              onChange={handleChange}
              className="
                textarea w-full h-32 
                border-gray-300 rounded-lg 
                focus:border-blue-600 focus:ring-1 focus:ring-blue-600
                transition duration-200 ease-in-out
              "
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 text-center mt-6">
            <button
              type="submit"
              disabled={loading}
              className={`
                w-full md:w-2/3 lg:w-1/2 
                py-3 px-12 text-lg font-bold rounded-full shadow-lg 
                transition-all duration-300 ease-in-out transform
                ${
                  loading
                    ? "bg-blue-300 text-white cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white hover:scale-[1.02] hover:shadow-blue-400/70"
                }
              `}
            >
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-sm mr-2"></span>
                  Updating Product...
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProducts;