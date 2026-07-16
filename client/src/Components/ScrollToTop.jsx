import { useState } from "react";
import { MdKeyboardArrowUp } from "react-icons/md";
import { animateScroll as scroll } from "react-scroll";

const ScrollToTop = () => {
  const [showUpArrowOnScroll, setShowUpArrowOnScroll] = useState(false);

  const showNavbar = () => {
    if (window.scrollY >= 234) {
      setShowUpArrowOnScroll(true);
    } else {
      setShowUpArrowOnScroll(false);
    }
  };

  window.addEventListener("scroll", showNavbar);

  const scrollToTop = () => {
    scroll.scrollToTop({ duration: 500 });
  };

  return (
    <div>
      <p
        onClick={scrollToTop}
        className={`fixed z-10 bottom-24 xl:bottom-8 bg-primary p-3 transition-all duration-500 rounded-full cursor-pointer shadow-lg ${
          showUpArrowOnScroll ? "right-4 opacity-100" : "-right-4 opacity-0"
        }`}
      >
        <MdKeyboardArrowUp className="w-7 h-7 text-white" />
      </p>
    </div>
  );
};

export default ScrollToTop;
