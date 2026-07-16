import { IoMdMenu } from "react-icons/io";
import { FaRegUser } from "react-icons/fa";
import paperIcon from "../../assets/paper.png";
import { Link } from "react-router-dom";
import MainSearch from "../../Shared/Search/MainSearch";
import PropTypes from "prop-types";
import MobileDrawer from "./MobileDrawer";
import { memo } from "react";
import { useContext } from "react";
import { BanProvider } from "../../context/BannerProvider";
import { MdPhonePaused } from "react-icons/md";
const UpperHeader = memo(function UpperHeader({
  isOpen,
  showDrawer,
  setShowDrawer,
  setIsAccountAndLoginOpen,
  isAccountAndLoginOpen,
  windowWidth,
}) {
  const { isCartOpen } = useContext(BanProvider);

  return (
    <>
      <div className={`container mx-auto   `}>
        <nav className="grid md:p-4 px-4 pt-2 space-y-1 xl:grid-cols-12 xl:justify-between items-center bg-primary sm:bg-transparent">
          {/* NAV START */}
          <div className="xl:col-span-2">
            {/* Logo */}
            <Link to="/" className="hidden text-3xl xl:block text-btnPrimary">
              Wee Enterprise
            </Link>

            <div className="flex items-center justify-between xl:hidden ">
              {/* MOBILE MENU TOGGLER */}
              <div>
                <IoMdMenu
                  className="cursor-pointer h-7 w-7 text-white"
                  onClick={() => {
                    setShowDrawer(true);
                  }}
                />
                <MobileDrawer
                  showDrawer={showDrawer}
                  setShowDrawer={setShowDrawer}
                />
              </div>

              {/* MOBILE LOGO */}
              <Link to="/" className="text-xl text-white">
                Wee Enterprise
              </Link>

              {/* USER TOGGLER */}
              <div>
                <FaRegUser
                  onClick={() => {
                    setIsAccountAndLoginOpen(true);
                  }}
                  className="w-5 h-5 cursor-pointer text-white"
                />
              </div>
            </div>
          </div>

          {/* NAV MIDDLE */}
          <div className="hidden xl:block xl:col-span-6">
            <MainSearch />
          </div>

          {/* NAV END */}
          <div className="xl:col-span-4 place-content-end">
            <div className="justify-end hidden md:gap-10 gap-5 xl:flex">
              {/* SUPPORT */}
              <div className="flex items-center gap-4 ">
                <div className="support-icon">
                  <MdPhonePaused className="text-4xl text-[#676767]" />
                </div>

                <div className="text-sm contact-info">
                  <p className="font-medium">Dedicated Support</p>
                  <p className="text-gray-500">+(123) 1234-567-8901</p>
                </div>
              </div>

              {/* QUOTATION REQUEST */}
              <Link to="/quotation">
                <div className="flex items-center gap-4">
                  <div className="support-icon">
                    <img
                      src={paperIcon}
                      alt="paper-icon"
                      width="32"
                      height="32"
                    />
                  </div>

                  <div className="text-sm contact-info">
                    <p className="font-medium">
                      Quotation <br /> Request
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </nav>
      </div>
      {/* Overlay */}
      {showDrawer ||
      isAccountAndLoginOpen ||
      isCartOpen ||
      (!(windowWidth <= 1536) && isOpen) ? (
        <div
          className={`fixed inset-0 bg-black/55 ${
            isAccountAndLoginOpen || isCartOpen ? "z-30" : "z-20"
          }`}
        ></div>
      ) : null}
    </>
  );
});
UpperHeader.propTypes = {
  showDrawer: PropTypes.bool,
  isOpen: PropTypes.bool,
  isAccountAndLoginOpen: PropTypes.bool,
  setShowDrawer: PropTypes.func,
  setIsAccountAndLoginOpen: PropTypes.func,
  windowWidth: PropTypes.number,
};

export default UpperHeader;
