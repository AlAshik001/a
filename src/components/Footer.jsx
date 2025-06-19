import React from "react";
import fotImg from "../assets/fotImg1.jpg";
import instaLogo from "../assets/instaLogo.png";
import fbLogo from "../assets/fbLogo.png";
import xLogo from "../assets/xLogo.png";

const Footer = () => {
  return (
    <div className="bg-white py-16 px-8">
      <div className="mx-10">
        <h1 className="text-[80px] font-500 mb-16">Contact us</h1>
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Image */}
          <div className="lg:w-1/2">
            <div className=" rounded-lg overflow-hidden">
              <img
                src={fotImg}
                alt="Team meeting"
                className="w-[450px] h-[550px] rounded-2xl object-cover"
              />
            </div>
          </div>

          {/* Right side */}
          <div className="lg:w-1/2">
            <p className="text-[25px] font-600 text-gray-600 mb-12 py-8 text-center leading-relaxed border-b-1 border-gray-300">
              If you have any questions or any general enquiries
              <br />
              contact us with these platforms
            </p>

            <div className="flex flex-col md:flex-row gap-20">
              {/* General Enquiries Section */}
              <div className="flex-1 pl-4">
                <h3 className="text-[20px] font-600 text-gray-800 mb-6">
                  General Enquiries
                </h3>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-[18px] font-800 text-gray-600">
                      Email
                    </h4>
                    <p className="text-gray-600 font-600">
                      helpingmbbs@gmail.com
                    </p>
                  </div>

                  <div>
                    <h4 className="text-[18px] font-800 text-gray-600">
                      Phone
                    </h4>
                    <p className="text-gray-600 font-600">+91 8825404647</p>
                  </div>
                </div>
              </div>

              {/* Vertical divider */}
              <div className="hidden md:block w-px bg-gray-200"></div>

              {/* Social Media */}
              <div className="flex-1">
                <h3 className="text-[20px] font-600 text-gray-800 mb-6">
                  Social Media
                </h3>

                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <img
                      src={instaLogo}
                      alt="instagram"
                      className="h-[20px] w-[20px] opacity-60"
                    ></img>
                    <span className="text-gray-600">Instagram</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src={fbLogo}
                      alt="facebook"
                      className="h-[20px] w-[20px] opacity-60"
                    ></img>
                    <span className="text-gray-600">Facebook</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src={xLogo}
                      alt="XTwitter"
                      className="h-[20px] w-[20px] opacity-60"
                    ></img>
                    <span className="text-gray-600">Twitter</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
