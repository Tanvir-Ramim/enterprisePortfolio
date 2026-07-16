import { useState, useEffect } from "react";
import NavigationBar from "../../Components/Header/NavigationBar";
import UpperHeader from "../../Components/Header/UpperHeader";
import PropTypes from "prop-types";

const Header = ({ setIsOpen, isOpen, windowWidth }) => {
  const [isFixed, setIsFixed] = useState(false);
  const [showDrawer, setShowDrawer] = useState(false);
  const [isAccountAndLoginOpen, setIsAccountAndLoginOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // set window scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth <= 1280 && window.scrollY > 100) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`${
        isFixed ? "fixed top-0 left-0 right-0 z-50 bg-primary shadow-lg" : ""
      } print:hidden`}
    >
      <UpperHeader
        setIsAccountAndLoginOpen={setIsAccountAndLoginOpen}
        isOpen={isOpen}
        showDrawer={showDrawer}
        setShowDrawer={setShowDrawer}
        isAccountAndLoginOpen={isAccountAndLoginOpen}
        isCartOpen={isCartOpen}
        windowWidth={windowWidth}
      />
      <NavigationBar
        isAccountAndLoginOpen={isAccountAndLoginOpen}
        setIsAccountAndLoginOpen={setIsAccountAndLoginOpen}
        setIsOpen={setIsOpen}
        isOpen={isOpen}
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
      />
    </div>
  );
};

Header.propTypes = {
  isOpen: PropTypes.bool,
  setIsOpen: PropTypes.func,
  windowWidth: PropTypes.number,
};

export default Header;
