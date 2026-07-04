import "./Crew.css";
import Mynav from "./Navbar";
import data from "./data.json";
import { useState } from "react";

function Crew() {
  const [currentCrew, setCurrentCrew] = useState(0);

  const crew = data.crew[currentCrew];

  return (
    <div
      className="
        min-h-screen
        bg-cover
        bg-center
        bg-[url('/assets/crew/background-crew-mobile.jpg')]
        md:bg-[url('/assets/crew/background-crew-tablet.jpg')]
        lg:bg-[url('/assets/crew/background-crew-desktop.jpg')]
      "
    >
      <Mynav />

      <div
        className="
          justify-center text-center text-gray-400 gap-2 tracking-wide font-barlow-condensed mt-7
          lg:text-left lg:ml-24 lg:text-2xl lg:mt-1
        "
      >
        <span className="text-gray-600 mr-5 tracking-wide font-bold">02</span>
        MEET YOUR CREW
      </div>

      <div
        className="
          mt-10
          lg:flex
          lg:flex-row
          lg:justify-between
          lg:items-end
          lg:px-24
          lg:mt-1
        "
      >
        <div
          className="
            mt-12
            justify-center
            text-center
            lg:text-left
            lg:max-w-137.5
            lg:mt-1
          "
        >
          <p
            className="
              font-bellefair
              text-3xl
              font-thin
              tracking-widest
              text-gray-600
              mb-8
              justify-center
              text-center
              lg:text-left
              lg:text-4xl
            "
          >
            {crew.role}
          </p>

          <p
            className="
              font-bellefair
              text-2xl
              font-thin
              tracking-normal
              text-white
              mb-8
              lg:text-left
              lg:text-7xl
            "
          >
            {crew.name}
          </p>

          <p
            className="
              font-barlow
              text-base/7
              font-normal
              tracking-normal
              text-gray-300
              text-center
              mx-2
              lg:text-left
              lg:mx-0
              lg:text-lg
              lg:leading-8
            "
          >
            {crew.bio}
          </p>

          <div
            className="
              mt-19
              flex
              gap-5
              justify-center
              text-center
              lg:justify-start
              lg:mt-10
            "
          >
            {data.crew.map((crew, index) => (
              <button
                className={`rounded-full h-3 w-3 lg:h-4 lg:w-4 ${
                  currentCrew === index ? "bg-white" : "bg-gray-600"
                }`}
                key={crew.name}
                onClick={() => setCurrentCrew(index)}
              ></button>
            ))}
          </div>
        </div>

        <div
          className="
            mt-20
            pb-10
            mx-3
            lg:mt-0
            lg:pb-0
            lg:mx-0
            lg:flex
            lg:justify-end
          "
        >
          <img
            src={crew.images.png}
            alt={crew.name}
            className="
              z-1
              lg:h-105.5
              lg:w-auto
            "
          />
        </div>
      </div>
    </div>
  );
}

export default Crew;
