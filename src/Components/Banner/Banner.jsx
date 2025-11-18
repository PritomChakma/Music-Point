import banner from "../../assets/Guitar-BannerImg.jpg";

const Banner = () => {
  return (
    <div className="relative h-[300px] md:h-[450px] lg:h-[550px] w-full">
      {/* Background Image */}
      <img
        src={banner}
        alt="Banner"
        className="w-full h-full object-cover object-center"
      />

      {/* Overlay (for better text visibility) */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Text Content */}
      <div className="absolute inset-0 flex flex-col justify-center w-10/12 md:w-5/12 text-white px-4">
        <h1 className="text-xl md:text-3xl lg:text-4xl font-bold mb-2">
          Best Guitar Shop In Bangladesh
        </h1>

        <p className="text-sm md:text-base max-w-2xl mb-4">
          Welcome to our online guitar shop! Discover premium guitars and
          accessories for all skill levels. Enjoy great prices, fast shipping,
          and expert advice.
        </p>

        <button className="px-5 py-2 border-2 border-orange-500 hover:bg-orange-500 duration-300 rounded-full text-white w-32">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default Banner;
