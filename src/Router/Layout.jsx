import { Outlet } from "react-router-dom";
import Footer from "../Components/Footer/Footer";
import Nav from "../Components/NavBar/Nav";

const Layout = () => {
  return (
    <div>
      <Nav></Nav>
      <div className="min-h-screen">
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Layout;
