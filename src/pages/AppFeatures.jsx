import React from "react";
import logo from "../assets/logo.png";
import bullet1 from "../assets/bullet1.png";
import bullet2 from "../assets/bullet2.png";
import playStore from "../assets/playStoreImg.png";
import phone1 from "../assets/phone1.png";
import phone2 from "../assets/phone2.png";
import { FaClock } from "react-icons/fa";
import JoinUsFooter from "../components/JoinUsFooter";

const AppFeatures = () => {
  return (
    <section className="px-6 md:px-10 py-10 relative">
      {/* Navbar */}
      <div className="absolute top-4 right-6 md:right-20 flex space-x-15 text-[25px] md:text-[30px] font-400 text-gray-500">
        <a href="#home" className="underline">
          Home
        </a>
        <a href="#contact" className="underline">
          Contact
        </a>
        <a href="#career" className="underline">
          Career
        </a>
      </div>
      {/* Logo and Play Store */}
      <div className="my-20  flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
        <div className="flex flex-row">
          <img
            src={logo}
            alt="Helping MBBS Logo"
            className="w-[170px] h-[100px]"
          />
          <h2 className="text-[65px] pb-2 font-bold">Helping MBBS</h2>
        </div>
        <img
          src={playStore}
          alt="Get it on Google Play"
          className="h-[130px]"
        />
      </div>

      {/* Feature */}
      <div className="flex flex-col md:flex-row items-center justify-around my-16">
        <img src={phone1} alt="App screen" className="w-48 md:w-200" />
        <div className="space-y-7 max-w-md mr-30">
          <h2 className="text-[65px] text-gray-800 font-bold">Helping MBBS</h2>
          <p className="flex items-start gap-2 text-[30px] text-gray-600 text-center">
            <img src={bullet1} className="mt-3 w-7 opacity-70"></img>
            Breaking complex topics into easy concepts to understand
          </p>
          <p className="flex items-start gap-2 text-[30px] text-gray-600 text-center">
            <img src={bullet1} className="mt-3 w-7 opacity-70"></img>
            Read up challenging subjects with one-to-one discussion with your
            favorite lecturer
          </p>
          <p className="flex items-start gap-2 text-[30px] text-gray-600 text-center">
            <img src={bullet1} className="mt-3 w-7 opacity-70"></img>
            It's Time saving and student-friendly
          </p>
        </div>
      </div>

      {/* Classes */}
      <div className="flex flex-col md:flex-row items-center justify-around mb-16 text-center">
        <div className="space-y-7 max-w-md ml-30">
          <h2 className="text-[65px] text-gray-800 font-bold">Classes</h2>
          <p className="flex items-start gap-2 text-[30px] text-gray-600 text-center">
            <img src={bullet2} className="mt-3 w-7 opacity-70"></img>
            <span>
              <strong>15 minutes class</strong>: Small topics with flow charts,
              exam oriented discussions
            </span>
          </p>
          <p className="flex items-start gap-2 text-[30px] text-gray-600 text-center">
            <img src={bullet2} className="mt-3 w-7 opacity-70"></img>
            <span>
              <strong>30 minutes class</strong>: Bigger topics with complex
              concepts for detailed discussion
            </span>
          </p>
        </div>

        <img src={phone2} alt="Class screen" className="w-48 md:w-200" />
      </div>

      {/* Callout */}
      <div className="text-[45px] text-gray-700 font-bold  mb-16 text-center">
        Important exam questions <br />
        and core concepts revision
      </div>
      {/* Footer */}
      <JoinUsFooter />
    </section>
  );
};

export default AppFeatures;
