import { Link } from "react-router-dom";
import { useState } from "react";

function Mynav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="flex justify-between items-center pt-3 font-barlow-condensed">
        <img
          className="w-10 h-10 ml-5"
          src="/assets/shared/logo.svg"
          alt="logo"
        />

        <div className="hidden lg:block flex-1 h-px bg-white/30 mx-10 z-10"></div>

        <div
          className="
            hidden md:flex
            items-center
            gap-8
            text-white/60
            px-8
            py-8
            bg-white/10
            backdrop-blur-xl
          "
        >
          <Link
            to="/"
            className="pb-2 border-b-2 border-transparent hover:border-white/50 transition-all"
          >
            <span className="text-white font-bold">00</span> HOME
          </Link>

          <Link
            to="/destination"
            className="pb-2 border-b-2 border-transparent hover:border-white/50 transition-all"
          >
            <span className="text-white font-bold">01</span> DESTINATION
          </Link>

          <Link
            to="/crew"
            className="pb-2 border-b-2 border-transparent hover:border-white/50 transition-all"
          >
            <span className="text-white font-bold">02</span> CREW
          </Link>

          <Link
            to="/technology"
            className="pb-2 border-b-2 border-transparent hover:border-white/50 transition-all"
          >
            <span className="text-white font-bold">03</span> TECHNOLOGY
          </Link>
        </div>

        <button
          className="md:hidden z-50"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <img
            className="mr-3"
            src={
              menuOpen
                ? "/assets/shared/icon-close.svg"
                : "/assets/shared/icon-hamburger.svg"
            }
            alt=""
          />
        </button>
      </div>

      {menuOpen && (
        <div
          className="
            fixed
            top-0
            right-0
            h-screen
            w-64
            bg-white/10
            backdrop-blur-2xl
            pt-32
            pl-8
            md:hidden
            z-40
          "
        >
          <div className="flex flex-col gap-8 text-white tracking-widest">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              <span className="font-bold mr-3">00</span>
              HOME
            </Link>

            <Link to="/destination" onClick={() => setMenuOpen(false)}>
              <span className="font-bold mr-3">01</span>
              DESTINATION
            </Link>

            <Link to="/crew" onClick={() => setMenuOpen(false)}>
              <span className="font-bold mr-3">02</span>
              CREW
            </Link>

            <Link to="/technology" onClick={() => setMenuOpen(false)}>
              <span className="font-bold mr-3">03</span>
              TECHNOLOGY
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

export default Mynav;
