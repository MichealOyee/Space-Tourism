import "./Destination.css";
import Mynav from "./Navbar";
import data from "./data.json";
import { useState } from "react";

function Technology() {
  const [currentTechnology, setCurrentTechnology] = useState(0);

  const technology = data.technology[currentTechnology];

  return (
    <div
      className="
      bg-cover bg-center h-300

      bg-[url('/assets/technology/background-technology-mobile.jpg')]
      md:bg-[url('/assets/technology/background-technology-tablet.jpg')]
      lg:bg-[url('/assets/technology/background-technology-desktop.jpg')]

      lg:h-screen
      "
    >
      <Mynav />

      <div
        className="
        text-center justify-center text-white flex gap-2 tracking-widest font-barlow-condensed mt-7

        lg:justify-start
        lg:text-left
        lg:ml-24
        lg:mt-1
        lg:text-2xl
        "
      >
        <span className="text-gray-600 mr-5 tracking-wide font-bold">03</span>
        SPACE LAUNCH 101
      </div>

      <div
        className="
        lg:flex
        lg:flex-row-reverse
        lg:justify-between
        lg:items-center
        lg:mt-1
        "
      >
        <div
          className="
          mt-15

          lg:mt-0
          "
        >
          <img
            src={technology.images.portrait}
            alt={technology.name}
            className="
            h-90

            lg:h-100
            lg:w-128.75
            lg:object-cover
            "
          />
        </div>

        <div
          className="
          mt-15 justify-center text-center

          lg:flex
          lg:items-center
          lg:text-left
          lg:justify-start
          lg:ml-24
          lg:gap-16
          lg:mt-10
          "
        >
          <div
            className="
            lg:flex
            lg:flex-col
            "
          >
            <div>
              {data.technology.map((tech, index) => (
                <button
                  className="
                  w-16 h-16 rounded-full border border-white text-white text-2xl font-bellefair mt-4 hover:bg-white hover:text-black mx-3

                  lg:w-20
                  lg:h-20
                  lg:mx-0
                  lg:block
                  lg:mb-4
                  "
                  key={tech.name}
                  onClick={() => setCurrentTechnology(index)}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>

          <div
            className="
            mt-15

            lg:mt-10
            lg:max-w-117.5
            "
          >
            <h1
              className="
              font-bellefair text-gray-500 text-xl mb-3

              lg:text-3xl
              "
            >
              THE TERMINOLOGY...
            </h1>

            <h1
              className="
              font-bellefair text-white text-2xl mb-8 tracking-wide uppercase

              lg:text-5xl
              lg:mb-5
              "
            >
              {technology.name}
            </h1>

            <p
              className="
              font-barlow text-gray-400 text-sm/7

              lg:text-lg
              lg:leading-9
              "
            >
              {technology.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Technology;
