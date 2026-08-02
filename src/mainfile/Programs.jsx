import React from "react";
import studentimage1 from "../assets/studentimage1.jpg";
import studentimage2 from "../assets/studentimage2.jpg";
import studentimage3 from "../assets/studentimage3.jpg";
import mastersdegree from "../assets/mastersdegree.jpg";
import { PiStudentDuotone } from "react-icons/pi";
import { SlGraduation } from "react-icons/sl";
import { FaStudiovinari } from "react-icons/fa6";
function Programs() {
  return (
    <div className="h-[300px]  w-screen">
      <div className="flex justify-center  flex-row items-center mt-[50px]">
        <div className="relative group">
          <img
            className="object-cover w-[250px] h-[250px] rounded-2xl "
            src={studentimage1}
            alt=""
          />
          <div
            className="rounded-2xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-1/2 
          w-[250px] h-[250px] opacity-0 group-hover:opacity-100
          transition-all duration-500 inset-0  bg-blue-900/50 "
          ></div>
          <SlGraduation
            className="absolute top-1/2 left-1/2
  -translate-x-1/2 -translate-y-1/2
  w-[90px] h-[70px] text-white
  opacity-0 group-hover:opacity-100 
  transition-all duration-500  rounded-2xl "
          />
        </div>
        <div className="relative group">
          <img
            className=" object-cover  w-[250px] h-[250px] rounded-2xl"
            src={studentimage2}
            alt=""
          />
          <div
            className="rounded-2xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-1/2 
          w-[250px] h-[250px] opacity-0 group-hover:opacity-100
          transition-all duration-500 inset-0  bg-blue-900/50 "
          ></div>
          <PiStudentDuotone
            className="text-white absolute -transfrom -translate-x-1/2 -translate-y-1/2
          opacity-0  group-hover:opacity-100 duration-500 
           top-1/2 left-1/2 translare-all w-[90px] h-[70px]"
          />
        </div>
        <div className="relative group">
          <img
            className="object-cover w-[250px] h-[250px] rounded-2xl"
            src={studentimage2}
            alt=""
          />
          <div
            className="rounded-2xl w-[250px] h-[250px] inset-0 absolute -transfrom -translate-x-1/2 -translate-y-1/2  opacity-0
          group-hover:opacity-100 duration-500 top-1/2 left-1/2 translate-all bg-blue-900/50"
          ></div>
          <img src="" alt="" />
          <FaStudiovinari className="opacity-0 text-white absolute -transfrom -translate-y-1/2 -translate-x-1/2
          group-hover:opacity-100 duration-500 top-1/2 left-1/2 translate-all  w-[100px] h-[80px]" />
        </div>
      </div>
    </div>
  );
}

export default Programs;
