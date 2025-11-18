import { useState } from "react";
// Removed 'bg' import since it was not used in the original component structure
// If you want a background, wrap the entire component in a styled div.

const categories = [
  "Guitar",
  "Keyboard",
  "Drums",
  "Violin",
  "Ukulele",
  "Accessories",
];

const AddProducts = () => {
  const [loading, setLoading] = useState(false);

  const handleAddProduct = (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const formData = new FormData(form);
    const product = Object.fromEntries(formData.entries());

    // Basic validation for the selected category (Prevent submitting the default option)
    if (product.category === "Select a Category" || !product.category) {
        alert("Please select a valid category.");
        setLoading(false);
        return;
    }
    
    console.log("New Product:", product);

    // Simulate API call delay
    setTimeout(() => {
      setLoading(false);
      alert("Product Added Successfully!");
      form.reset();
    }, 1200); // Slightly increased delay for a smoother feedback experience
  };

  return (
    // Outer container for padding and background styling
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      
      {/* Form Card: Modern, elevated design */}
      <div className="
        max-w-4xl w-full mx-auto p-10 
        bg-white 
        shadow-2xl shadow-orange-100/70 
        rounded-2xl 
        border-t-4 border-orange-500 
        transition-shadow duration-300
      ">
        <h2 className="text-4xl font-black text-gray-800 text-center mb-10 tracking-wide">
          Inventory <span className="text-orange-600">Creation</span>
        </h2>

        <form
          onSubmit={handleAddProduct}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6"
        >
          {/* Input Styling: Clean, professional, and accessible */}
          
          {/* Product Name */}
          <div className="form-control">
            <label className="label font-bold text-gray-700 text-sm mb-1">
              Product Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g., Yamaha P-45 Digital Piano"
              className="
                input w-full 
                border-gray-300 rounded-lg 
      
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
              className="
                select w-full 
                border-gray-300 rounded-lg 
          
                appearance-none bg-white 
                transition duration-200 ease-in-out
              "
              required
            >
              {/* Note: Added 'value' to 'disabled selected' option for better form handling */}
              <option disabled selected value="Select a Category">
                Select a Category
              </option>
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
              className="
                input w-full 
                border-gray-300 rounded-lg 
       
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
              className="
                input w-full 
                border-gray-300 rounded-lg 
              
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
              type="url" // Using type="url" for better semantic validation
              name="image"
              placeholder="Paste a direct image link (https://...)"
              className="
                input w-full 
                border-gray-300 rounded-lg 
             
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
              className="
                textarea w-full h-32 
                border-gray-300 rounded-lg 
               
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
                    ? "bg-orange-300 text-white cursor-not-allowed"
                    : "bg-orange-500 hover:bg-orange-600 text-white hover:scale-[1.02] hover:shadow-orange-400/70"
                }
              `}
            >
              {loading ? (
                // Use a proper loading indicator for professionalism
                <>
                  <span className="loading loading-spinner loading-sm mr-2"></span>
                  Adding Product...
                </>
              ) : (
                "Add Product"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProducts;