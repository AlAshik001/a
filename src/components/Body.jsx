import React from "react";
import Banner from "./Banner";
import bodyImg1 from "../assets/bodyImg1.jpg";
import bodyImg2 from "../assets/bodyImg2.jpg";
import bodyImg3 from "../assets/bodyImg3.jpg";
import bodyImg4 from "../assets/bodyImg4.jpg";
import docCToA from "../assets/cToA.jpg";

const Body = () => {
  return (
    <>
      {/*Banner */}
      <Banner />
      {/* Journey */}
      <section className="mx-auto py-10 space-y-14">
        {/* 1 */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="relative overflow-hidden py-16 px-4 md:px-8">
            {/* Pink Circle */}
            <div className="absolute top-[100px] left-[-60px] w-[200px] h-[200px] bg-red-100 rounded-full z-0"></div>
            {/* Green Circle */}
            <div className="absolute bottom-[60px] left-[60%] w-[60px] h-[60px] bg-green-200 rounded-full z-0"></div>
            {/* Content */}
            <div className="relative z-10  mx-3 my-4 text-center space-y-3">
              <h1 className="text-[45px] font-600 leading-tight text-black">
                <span className=" decoration-2">
                  Struggling to pass MBBS Exams?
                </span>
                <br />
                You’re <span className="text-[#2975D8]">not alone</span>
              </h1>

              <p className="text-gray-700 text-[30px] font-500">
                Meet Rahul, a medical student who tried everything—but nothing
                worked. Until he{" "}
                <span className="text-[#2975D8]">found us</span>.
              </p>

              <button className="bg-[#06033D] text-white px-6 py-3 rounded-full text-[30px] font-500 hover:bg-[#24206A] transition">
                Start Learning Now!
              </button>
            </div>
          </div>

          <img
            src={bodyImg1}
            alt="Student stressed"
            className="w-[880px] h-[600px] md:w-1/2 rounded-2xl mx-10"
          />
        </div>

        {/* 2 */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Image */}
          <img
            src={bodyImg2}
            alt="Confused student"
            className="w-[880px] h-[600px] md:w-1/2 rounded-2xl mx-10"
          />
          {/* Text Content */}
          <div className=" space-y-6 text-center mx-25">
            <h1 className="text-[45px] font-600 leading-tight text-black">
              Why MBBS Feels Hard?
            </h1>
            <ul className="space-y-4 text-center">
              <li className="text-red-600 text-[30px] font-500 flex items-center gap-2">
                ❌{" "}
                <span className="text-gray-800">
                  Too many books, too little time
                </span>
              </li>
              <li className="text-red-600 text-[30px] font-500 flex items-center gap-2 relative">
                ❌
                <span className="text-gray-800 relative z-10">
                  Confusing medical jargon
                </span>
                {/* Purple background circle */}
                <span className="absolute left-20 top-1/2 -translate-y-1/2 w-[80px] h-[80px] bg-purple-200 rounded-full z-0"></span>
              </li>
              <li className="text-red-600 text-[30px] font-500 flex items-center gap-2">
                ❌{" "}
                <span className="text-gray-800">
                  No structured revision plan
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 3*/}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Text Content */}
          <div className=" space-y-6 text-center mx-5">
            <h1 className="text-[45px] font-600 leading-tight text-black">
              Then he found our website”
              <span className="text-[#2975D8]"> Helping MBBS</span>” a smarter
              way to study
            </h1>
            <ul className="space-y-4 text-center mx-20">
              <li className="text-[30px] font-500 flex items-center gap-2 ">
                ✅ Short, clear video lectures
              </li>
              <li className="text-[30px] font-500 flex items-center gap-2 relative">
                <span className="z-10">✅ Smart revision techniques</span>
                {/* Purple background circle */}
                <span className="absolute left-20 top-1/2 -translate-y-1/2 w-[70px] h-[70px] bg-[#FFF0B0] rounded-full z-0"></span>
              </li>
              <li className=" text-[30px] font-500 flex items-center gap-2">
                ✅ MCQs & Mock Tests
              </li>
              <li className=" text-[30px] font-500 flex items-center gap-2">
                ✅ Mentor Support
              </li>
            </ul>
          </div>
          {/* Image */}
          <img
            src={bodyImg3}
            alt="Confused student"
            className="w-[880px] h-[600px] md:w-1/2 rounded-2xl mx-10"
          />
        </div>

        {/* 4 */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 space-y-2">
          <img
            src={bodyImg4}
            alt="Student stressed"
            className="w-[880px] h-[600px] md:w-1/2 rounded-2xl mx-10"
          />
          <div className="relative overflow-hidden py-16 px-4 md:px-8">
            {/*Circle */}
            <div className="absolute top-[100px] right-[-60px] w-[200px] h-[200px] bg-[#F4B28E] rounded-full z-0"></div>
            {/* Content */}
            <div className="relative z-10  mx-3 my-4 text-center space-y-3">
              <h1 className="text-[45px] font-600 leading-tight text-black">
                Then everthing changed, he passed all the exams with
                <span className="text-[#2975D8]"> great marks</span>
              </h1>

              <p className="text-gray-700 text-[30px] font-500">
                “This platform made complex topics simple for me!” <br></br>
                “Cleared my exams after failing twice. Best decision ever!” –
                Rahul
              </p>

              <button className="bg-[#06033D] text-white px-6 py-3 rounded-full text-[30px] font-500 mx-10 hover:bg-[#24206A] transition">
                Start Your Journey!
              </button>
            </div>
          </div>
        </div>
      </section>
      {/*Why us*/}
      <section className="px-4 py-16 rounded-2xl mx-auto">
        <h2 className="text-center text-[65px] font-bold mb-12 leading-tight">
          Why us?
        </h2>
        <div className="flex flex-col md:flex-row justify-between gap-6 mx-10 my-20">
          <div className="bg-[#D1FAF3] p-8 rounded-2xl w-[450px]">
            <h3 className="text-[35px] font-600 mb-2">
              01 Learn with Great Instructors
            </h3>
            <p className="text-[20px] text-gray-700 leading-relaxed">
              Experienced Lecturers for every Topics, Learn tougher topics
              within minutes.
            </p>
          </div>
          <div className="bg-[#D1FAF3] p-8 rounded-2xl w-[450px]">
            <h3 className="text-[35px] font-600 mb-2">
              02 Mock test every month
            </h3>
            <p className="text-[20px] text-gray-700 leading-relaxed">
              Conducting mock test consistently makes the students confident.
            </p>
          </div>
        </div>

        <h2 className="text-center text-[65px] font-bold mb-12 leading-tight">
          Our impact in numbers
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center border-1 rounded-2xl mx-10 py-15">
          <div>
            <p className="text-[50px] font-bold">95%</p>
            <p className="text-[20px] text-gray-600">Pass rate</p>
          </div>
          <div>
            <p className="text-[50px] font-bold">1000+</p>
            <p className="text-[20px] text-gray-600">Students Helped</p>
          </div>
          <div>
            <p className="text-[50px] font-bold">15%</p>
            <p className="text-[20px] text-gray-600">Score Improvement</p>
          </div>
          <div>
            <p className="text-[50px] font-bold">1000+</p>
            <p className="text-[20px] text-gray-600">Practice Questions</p>
          </div>
        </div>
      </section>
      {/*Call to Action */}
      <section className="px-6 py-16  mx-10 grid md:grid-cols-2 gap-10 items-center flex-col justify-between space-y-3">
        <div className="space-y-6">
          <h2 className="text-[45px] font-600 leading-tight text-black">
            The harder you’ll work for something, the greater you will feel when
            you’ll <span className="text-[#2975D8]">achieve it</span>
          </h2>
          <p className="text-gray-700 text-[30px] font-500">
            “You don't have to be brilliant to be a{" "}
            <span className="text-[#2975D8]">Doctor</span>
          </p>
          <div className="flex gap-4 flex-wrap mt-4 bg-[#06033D] rounded-3xl justify-around">
            <div className=" text-white px-4 py-10 text-center">
              <p className="text-[40px] font-bold">50+</p>
              <p className="text-[20px]">Doctors</p>
            </div>
            <div className=" text-white px-8 py-10 text-center border-x-2 border-white-">
              <p className="text-[40px] font-bold">
                15<span className="text-[20px]">mins</span>
              </p>
              <p className="text-[20px]">Class</p>
            </div>
            <div className=" text-white px-4 py-10 text-center">
              <p className="text-[40px] font-bold">
                30<span className="text-[20px]">mins</span>
              </p>
              <p className="text-[20px]">Class</p>
            </div>
          </div>

          <button className="bg-[#06033D] text-white px-6 py-3 my-10 rounded-full text-[30px] font-500 hover:bg-[#24206A] transition">
            Download Now!
          </button>
        </div>
        <div>
          <img
            src={docCToA}
            alt="Doctor"
            className="rounded-tl-4xl rounded-br-4xl border-[#39A7C9] border-b-[20px] border-r-[20px] overflow-hidden relative z-10 h-[550px] w-[550px] ml-40"
          />
        </div>
      </section>
    </>
  );
};

export default Body;
