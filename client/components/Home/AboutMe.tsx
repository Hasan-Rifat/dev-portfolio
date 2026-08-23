import Image from "next/image";
import React from "react";
import img from "../../images/hero-left.svg";
import { FaDownload } from "react-icons/fa";

type AboutMeProps = {};

const AboutMe: React.FC<AboutMeProps> = () => {
  const stats = [
    { id: 1, number: "18+", label: "Projects Completed" },
    { id: 2, number: "37+", label: "Five Star Reviews" },
    { id: 3, number: "2+", label: "Years Experience" },
    { id: 4, number: "100%", label: "Job Success Score" },
  ];

  return (
    <section
      id="about"
      className="py-20 min-h-screen flex items-center border-b-[1px] dark:border-accent border-[#0000] dark:bg-[#212428]"
      // className="py-[400px] h-screen flex items-center  border-b-[1px] dark:border-accent border-[#0000] dark:bg-success"
    >
      <div className="xl:container mx-auto px-[5%] py-[0.5%]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 ">
          <div>
            <div>
              <div className="">
                <h5
                  className="text-left font-semibold text-primary 
            text-base leading-9 capitalize mb-2"
                >
                  About Me
                </h5>
                <h2
                  className="
            xl:text-4xl
            md:text-[32px] md:leading-[44px]
            sm:text-[30px] sm:leading-[40px]
            text-[24px] leading-[36px] 
            dark:text-[#fff] text-secondary font-extrabold"
                >
                  <span className="dark:text-primary"> Who Am</span> I?
                </h2>
              </div>
            </div>
            <div
              className="dark:text-[#e2e8f0] text-[#4e545d]
              lg:text-[20px] leading-[26px] sm:leading-8 
              md:text-[18px] 
              sm:text-[16px]  py-[20px] sm:pt-[20px] sm:pb-[25px]
              text-[14px]  "
            >
              <p className="font-semibold mb-4">
                I&apos;m Hasan Rifat, a passionate Full Stack Developer from
                Bangladesh with hands-on experience building real-world web
                applications for clients across different industries.
              </p>
              <p className="mb-4">
                I specialize in the MERN stack and Next.js — creating everything
                from AI-powered platforms to business websites and SaaS
                applications. I have worked with clients from India, Poland, and
                beyond to deliver production-ready web solutions.
              </p>
              <p className="">
                My goal is simple: understand what my client needs, build it
                clean and fast, and make sure it works in the real world — not
                just in theory.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              {stats.map(({ id, number, label }) => (
                <div
                  key={id}
                  className="p-4 dark:bg-[#181a1d] bg-[#fff] rounded-xl shadow-md text-center"
                >
                  <h3 className="text-2xl font-extrabold dark:text-primary text-primary">
                    {number}
                  </h3>
                  <p className="text-xs dark:text-[#adb5bd] text-[#666] mt-1 font-medium">
                    {label}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <a href="#" className="btn inline-flex items-center gap-2">
                <FaDownload /> Download CV
              </a>
            </div>
          </div>
          <div className="p-20 relative mb-5 sm:mb-0">
            <Image
              src={img}
              alt="about me image"
              className=" dark:bg-[#181a1d] bg-[#fff]  rounded-xl shadow-xl"
              fill
            />
          </div>
        </div>
      </div>
    </section>
  );
};
export default AboutMe;
