import { Outlet } from "react-router-dom";
import Footer from "../Shared/Footer/Footer";
import Header from "../Shared/Header/Header";
import CategoryDrawer from "../Components/Drawer/CategoryDrawer";
import { useEffect, useState } from "react";
import ScrollToTop from "../Components/ScrollToTop";
import FooterNav from "../Shared/Footer/FooterNav";

const MainLayout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // set window inner width
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div>
      <CategoryDrawer
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        windowWidth={windowWidth}
      />
      <div>
        <Header
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          windowWidth={windowWidth}
        />
      </div>
      <Outlet />
      <ScrollToTop />
      <div>
        <FooterNav />
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
