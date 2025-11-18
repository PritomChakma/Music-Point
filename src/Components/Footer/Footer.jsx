const Footer = () => {
  return (
    <footer className="bg-[#0d0d0d] text-gray-300 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand / Logo */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">TuneStore 🎵</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your trusted shop for premium musical instruments. Play the rhythm
            of your passion with the best quality gear!
          </p>
        </div>

        {/* Shop Links */}
        <div className="flex flex-col">
          <h6 className="footer-title text-orange-400">Shop</h6>
          <a className="link link-hover text-gray-300">Guitars</a>
          <a className="link link-hover text-gray-300">Keyboards</a>
          <a className="link link-hover text-gray-300">Drums</a>
          <a className="link link-hover text-gray-300">Violins</a>
          <a className="link link-hover text-gray-300">Ukulele</a>
        </div>

        {/* Support */}
        <div className="flex flex-col">
          <h6 className="footer-title text-orange-400">Support</h6>
          <a className="link link-hover text-gray-300">Help Center</a>
          <a className="link link-hover text-gray-300">Warranty & Repair</a>
          <a className="link link-hover text-gray-300">Order Tracking</a>
          <a className="link link-hover text-gray-300">Shipping Policy</a>
        </div>

        {/* Social */}
        <div>
          <h6 className="footer-title text-orange-400">Follow Us</h6>
          <div className="flex gap-4 mt-2 text-white">
            {/* Facebook */}
            <a className="hover:text-orange-400 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M9 8H6v4h3v12h5V12h3.6l.4-4h-4V6.3C14 5.3 14.2 5 15.2 5H18V1h-3.8C10.6 1 9 2.6 9 5.8V8z" />
              </svg>
            </a>

            {/* Instagram */}
            <a className="hover:text-orange-400 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 
                5-5V7c0-2.8-2.2-5-5-5H7zm10 2c1.7 0 3 1.3 3 3v10c0 
                1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3h10zm-5 
                3a5 5 0 100 10 5 5 0 000-10zm0 2.2a2.8 2.8 0 110 5.6 
                2.8 2.8 0 010-5.6zM17.3 6a1 1 0 110 2 1 1 0 010-2z"
                />
              </svg>
            </a>

            {/* YouTube */}
            <a className="hover:text-orange-400 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M19.6 3.2c-3.6-.2-11.6-.2-15.2 0C.5 3.5 0 5.8 0 12s.5 8.5 
                4.4 8.8c3.6.2 11.6.2 15.2 0 3.9-.3 4.4-2.6 4.4-8.8s-.5-8.5-4.4-8.8zM9 16V8l8 
                4-8 4z"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-gray-500 text-sm mt-10 border-t border-gray-700 pt-5">
        © {new Date().getFullYear()} TuneStore. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
