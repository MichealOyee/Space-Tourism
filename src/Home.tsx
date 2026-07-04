import "./Home.css";
import Mynav from "./Navbar";
import { Link } from "react-router-dom";

function Myheader() {
  return (
    <div
      className="bg-cover bg-center h-200 lg:h-146 
          bg-[url('/assets/home/background-home-mobile.jpg')]
    md:bg-[url('/assets/home/background-home-tablet.jpg')]
    lg:bg-[url('/assets/home/background-home-desktop.jpg')]
    "
    >
      <Mynav />
      <div
        className="justify-center text-center mt-30
                lg:flex lg:justify-between lg:items-end
                lg:text-left lg:px-24 lg:mt-15"
      >
        <div className="text-white lg:max-w-112.5">
          <p
            className="font-barlow-condensed text-gray-400 tracking-wide mb-5 justify-center text-center
              lg:text-left lg:text-xl lg:tracking-[4px]"
          >
            SO, YOU WANT TO TRAVEL TO
          </p>
          <h1
            className="font-bellefair text-6xl mb-5
               lg:text-[150px] lg:leading-none"
          >
            SPACE
          </h1>
          <p
            className="font-barlow text-gray-500 justify-center text-center mb-50
              lg:text-left lg:text-lg lg:leading-8 lg:mb-0"
          >
            Let’s face it; if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we’ll give you a truly out of this
            world experience!
          </p>
        </div>
        <div
          className="ml-24 bg-white flex items-center justify-center rounded-full w-30.5 h-30.5
             lg:ml-0 lg:w-68 lg:h-68 lg:mb-10 
               transition-shadow duration-400
               hover:shadow-[0_0_0_80px_rgba(255,255,255,0.1)] hover:text-gray-400"
        >
          <Link to="/destination">
            <button
              className="font-bellefair text-xl tracking-wide w-50 h-50 rounded-full hover:cursor-pointer
                   lg:text-3xl"
            >
              EXPLORE
            </button>{" "}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Myheader;
