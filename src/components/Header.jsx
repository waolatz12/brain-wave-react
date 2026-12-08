import React from "react";
import { brainwave } from "../assets";
import { disableBodyScroll, enableBodyScroll } from "body-scroll-lock";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { navigation } from "../constants";
import MenuSvg from "../assets/svg/MenuSvg";
import { HamburgerMenu } from "./design/Header";
import Button from "./Button";

const Header = () => {
  const pathname = useLocation();

  const [openNavigation, setOpenNavigation] = useState(false);

  const toggleNavigation = () => {
    if (openNavigation) {
      setOpenNavigation(false);
      enableBodyScroll();
    } else {
      setOpenNavigation(true);
      disableBodyScroll();
    }
  };

  const handleClick = () => {
    if (!openNavigation) return;
    enableBodyScroll();
    setOpenNavigation(false);
  };

  useEffect(() => {
    document.body.style.overflow = openNavigation ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [openNavigation]);
  // console.log(window.innerWidth);
  return (
    <div className="fixed top-0 left-0 w-full z-50 border-b border-n-6 lg:bg-n-8/90 lg:backdrop-blur-sm">
      <div className="flex items-center px-5 lg:px-7.5 xl:px-10 max-lg:py-4">
        <a className="block w-48 xl:mr-8" href="#hero">
          <img src={brainwave} alt="Brainwave" width={190} height={40} />
        </a>

        <nav
          className={`${openNavigation ? "flex" : "hidden"} fixed top-20 left-0 right-0 bottom-0 bg-n-8 lg:static lg:flex lg:mx-auto lg:bg-transparent`}
        >
          <div className="relative z-2 flex flex-col items-center justify-center m-auto lg:flex-row">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.url}
                onClick={handleClick}
                className={`block relative font-code text-2xl uppercase text-n-1 transition-colors hover:text-color-1 
                    ${item.onlyMobile ? "lg:hidden" : ""} 
                    px-6 py-6 md:py-8 lg:-mr-px text-xs font-semibold 
                    ${item.url === pathname.hash ? "z-2 lg:text-n-1" : "lg:text-n-1/50"} 
                    lg:leading-5 lg:hover:text-n-1 xl:px-12`}
              >
                {item.title}
              </a>
            ))}
          </div>
          <HamburgerMenu />
        </nav>

        <a
          href="#pricing"
          className="button hidden mr-8 text-n-1/50 transition-colors hover:text-n-1 lg:block"
        >
          New Account
        </a>
        <Button className="hidden lg:flex" href="#pricing">
          Sign In
        </Button>
        <Button className="ml-auto lg:hidden px-3" onClick={toggleNavigation}>
          <MenuSvg openNavigation={openNavigation} />
        </Button>
      </div>
    </div>
  );
};

export default Header;
