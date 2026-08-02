import React from "react";
import collegestudents from "../assets/collegestudents.jpg";
import { FaArrowRightLong } from "react-icons/fa6";
function Images() {
  return (
    <div>
      <div className="h-screen w-screen relative ">
        <img
          className="h-screen w-screen object-cover"
          src={collegestudents}
          alt=""
        />
      </div>
      <div className="absolute inset-0 bg-blue-900/50 "></div>
      <div className=" bg-cover bg-center absolute inset-0 flex flex-col
       justify-center items-center text-white z-10 ">
        <div className="w-[500px] h-[100px]  mb-4">
          <span className="text-4xl font-medium mb-4 md:text-4xl  bg-cover bg-center">
            We Ensure better edduction for a better world
          </span>
        </div>
        <div className="w-[500px] h-[100px] bg-cover bg-center">
          {" "}
          <span className="text-xl ">
            Our cutting-edge curriculum is disigned to empower student with the
            knowledge , skill and experience needed to excel in the dynomic
            field od ediction
          </span>
        </div>
        <div className="w-full  flex justify-center items-center gap-2 ">
          <button className="bg-white text-black rounded-2xl w-[150px] flex flex-row text-center ">
            Explore more{<FaArrowRightLong className="mt-1 ml-1 flex justify-end " />}
          </button>
         
        </div>
      </div>
    </div>
  );
}

export default Images;
