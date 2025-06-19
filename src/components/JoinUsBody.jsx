import React from "react";
import formBg from "../assets/aboutFormBg.jpg";

const JoinUsBody = () => {
  return (
    <section className="px-6 py-17 md:px-20 bg-white text-gray-800">
      {/* Title */}
      <h2 className="text-2xl md:text-[70px] font-semibold mb-8 w-fit">
        Want to Work With us?
      </h2>
      {/* Form layout */}
      <div className="flex flex-col md:flex-row md:items-start gap-10">
        {/* Labels */}
        <div className="space-y-15 text-right mt-20 text-[35px] md:w-1/2 font-semibold">
          <div>Doctor Name:</div>
          <div>Subject:</div>
          <div>Registration number:</div>
          <div>State Council:</div>
          <div>Years of Teaching Experience:</div>
          <div>Upload Certificates:</div>
        </div>
        {/* Form  */}
        <div
          className="md:w-1/2 p-20 rounded-4xl bg-cover bg-center opacity-80 h-[800px] bg-no-repeat space-y-13"
          style={{ backgroundImage: `url(${formBg})` }}
        >
          <input
            type="text"
            className="w-full bg-transparent px-4 py-2 rounded-2xl border-3 h-15 text-2xl focus:outline-none"
          />
          <input
            type="text"
            className="w-full bg-transparent px-4 py-2 rounded-2xl border-3 h-15 text-2xl focus:outline-none"
          />
          <input
            type="text"
            className="w-full bg-transparent px-4 py-2 rounded-2xl border-3 h-15 text-2xl focus:outline-none"
          />
          <input
            type="text"
            className="w-full bg-transparent px-4 py-2 rounded-2xl border-3 h-15 text-2xl focus:outline-none"
          />
          <input
            type="text"
            className="w-full bg-transparent px-4 py-2 rounded-2xl border-3 h-15 text-2xl focus:outline-none"
          />
          {/* Upload Field */}
          <select className="w-full px-4 py-2 rounded-2xl border-3 bg-transparent h-15 text-2xl bg-opacity-70 focus:outline-none">
            <option>Upload Certificates</option>
          </select>
        </div>
      </div>
      {/* text */}
      <div className="my-20 text-center space-y-20">
        <p className="text-[55px] font-medium">
          Easier way to spend your time usefully.
        </p>
        <p className="text-[55px] font-medium">
          More exposure to different prototypes of students <br /> from various
          colleges and universities.
        </p>
      </div>
    </section>
  );
};

export default JoinUsBody;
