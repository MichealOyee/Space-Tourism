import "./Destination.css";
import Mynav from "./Navbar";

import data from "./data.json";
import { useState } from "react";

function Destination() {
  const [currentDestination, setCurrentDestination] = useState(0);

  const destination = data.destinations[currentDestination];
  return (
    <div
      className="
    min-h-screen
    bg-cover
    bg-center
    bg-[url('/assets/destination/background-destination-mobile.jpg')]
    md:bg-[url('/assets/destination/background-destination-tablet.jpg')]
    lg:bg-[url('/assets/destination/background-destination-desktop.jpg')]
  "
    >
      <Mynav />
      <div
        className="text-center justify-center text-white flex gap-2 tracking-widest font-barlow-condensed mt-7
lg:justify-start lg:ml-24 lg:mt-0 lg:text-2xl"
      >
        <span className=" text-gray-600 mr-5 tracking-wide font-bold">01</span>
        PICK YOUR DESTINATION
      </div>
      <div
        className="
  mt-6
  flex
  flex-col
  lg:flex-row
  lg:justify-evenly
  lg:items-center
  lg:mt-0
"
      >
        <div>
          <img
            src={destination.images.png}
            alt={destination.name}
            className="
 h-50
mt-8
mb-8
mx-auto
lg:h-99.25
lg:w-99.25
lg:mt-3
  "
          />
        </div>
        <div
          className="
lg:max-w-111.25"
        >
          <div
            className=" text-gray-400 font-barlow-condensed flex justify-around text-sm mb-6
lg:justify-start lg:gap-8"
          >
            {data.destinations.map((destination, index) => (
              <button
                className={`pb-2 border-b-2 ${
                  currentDestination === index
                    ? "border-white text-white"
                    : "border-transparent hover:border-white/50"
                }`}
                key={destination.name}
                onClick={() => setCurrentDestination(index)}
              >
                {destination.name.toUpperCase()}
              </button>
            ))}
          </div>
          <h1
            className="font-bellefair text-white text-6xl mb-6 tracking-wide uppercase justify-center text-center
          lg:text-left lg:text-[100px] lg:leading-none"
          >
            {destination.name}
          </h1>
          <p
            className="font-barlow text-gray-400 text-sm/7 text-center mx-2 lg:text-left lg:text-base lg:mx-0

"
          >
            {destination.description}
          </p>
          <div className="w-full h-px bg-white/30 my-8 lg:my-6"></div>
          <div
            className="
  mt-8
  flex
  flex-col
  md:flex-row
  justify-center
  gap-12
  lg:justify-start
  lg:gap-20
"
          >
            <div className="text-sm/7 justify-center text-center lg:text-left">
              <p className="text-gray-500 font-barlow">AVG. DISTANCE</p>
              <p className="text-gray-300 font-bellefair text-2xl">
                {destination.distance}
              </p>
            </div>
            <div className="text-sm/7 justify-center text-center mt-8 pb-55 lg:text-left lg:mt-0 lg:pb-0">
              <p className="text-gray-500 font-barlow">EST. TRAVEL TIME</p>
              <p className="text-gray-300 font-bellefair text-2xl">
                {destination.travel}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Destination;
