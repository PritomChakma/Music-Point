import { Link } from "react-router-dom";
import ACCESSORIES from "../../assets/Accosories.png";
import Drums from "../../assets/Drams.png";
import Guitar from "../../assets/Guitar.png";
import Keyboard from "../../assets/Keayboard.png";
import playingGuitar from "../../assets/playing-guitar.png";
import Ukulele from "../../assets/Ukulele.png";
import Violin from "../../assets/violin.png";

const categories = [
  { name: "Guitar", img: Guitar, path: "/category/guitar" },
  { name: "Keyboard", img: Keyboard, path: "/category/keyboard" },
  { name: "Drums", img: Drums, path: "/category/drums" },
  { name: "Violin", img: Violin, path: "/category/violin" },
  { name: "Ukulele", img: Ukulele, path: "/category/ukulele" },
  { name: "Accosories", img: ACCESSORIES, path: "/category/Accosories" },
];

const Category = () => {
  return (
    <div className="py-12 px-4">

      {/* Heading */}
      <div className="flex items-center justify-center mb-12">
        <div className="border border-orange-500 w-full"></div>
        <h2 className="mx-4 text-2xl md:text-4xl font-bold text-center w-lg">
          Shop by <span className="text-orange-500">Category</span>
        </h2>
        <div className="border border-orange-500 w-full"></div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Image Section */}
        <div className="lg:col-span-4 bg-[#70a9a1] p-5 rounded-lg hidden lg:block">
          <img
            src={playingGuitar}
            alt="Playing Guitar"
            className="w-full h-[350px] object-cover"
          />
          <h1 className="text-center text-white font font-semibold py-5">Where words fail,<br></br> music speaks.</h1>
        </div>

        {/* Right Categories Section */}
        <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-2">
          {categories.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className="group bg-white p-4  transition-all duration-300 text-center"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-20 lg:h-32 object-contain mx-auto group-hover:scale-110 transition duration-300"
              />

              <h3 className="mt-3 text-lg font-semibold group-hover:text-orange-500">
                {item.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Category;
