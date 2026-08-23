"use client";
import React from "react";

import heroLeftImg from "../../images/aboutme.svg";
import Image from "next/image";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { SiUpwork, SiFiverr } from "react-icons/si";
import Link from "next/link";

type HeroProps = {};

const Hero: React.FC<HeroProps> = () => {
  return (
    <section
      id="home"
      className={`h-screen flex items-center  border-b-[1px] dark:border-accent border-[#0000] dark:bg-[#212428] bg-[#ebf1f6] overflow-hidden`}
      //bg-[#dde5ef]
    >
      <div className="xl:container mx-auto px-[5%] py-[0.5%] ">
        <div className="md:grid md:grid-cols-8 gap-10 xl:gap-10 2xl:gap-20 md:items-center">
          <div className="md:col-span-4  dark:bg-[#181a1d]  bg-[#fff] p-16 rounded-xl shadow-xl">
            {/* <Image src={heroLeftImg} alt="hero image" /> */}
            <div className="p-3 relative w-full h-full">
              <Image
                src={heroLeftImg}
                alt="about me image"
                className=" dark:bg-[#181a1d] bg-[#fff]   rounded-xl "
                layout="responsive"
              />
            </div>
          </div>
          <div
            className="
          md:col-span-4 
          md:mt-0 mt-10 
          "
          >
            <h5
              className="
           
            md:text-base
            text-sm
            dark:text-[#fff] text-[#212428] font-semibold"
            >
              <span className="">Hi, I&apos;m</span> Hasan Rifat
            </h5>
            <h2
              className="
            xl:text-4xl
            lg:text-[32px] lg:leading-[44px]
            md:text-[24px] md:leading-[40px]
            text-[22px] leading-[36px] 
            dark:text-[#fff] text-secondary font-extrabold"
            >
              <span className="dark:text-primary"> Full Stack Developer</span> | MERN &amp; Next.js Specialist
            </h2>

            <p
              className="dark:text-[#e2e8f0] text-[#212428]
            lg:text-[20px] leading-[26px] sm:leading-8 
            md:text-[18px] 
            sm:text-[16px]  py-[20px] sm:pt-[20px] sm:pb-[25px]
            text-[14px] 
            "
            >
              I build fast, scalable, and modern web applications that solve real business problems.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <div className=" flex items-center gap-4  ">
                <a href="#work" className="btn">View My Work</a>
                <a href="#contact" className="btn">Hire Me</a>
              </div>
              <div className="flex gap-2  sm:ml-3 ">
                <Link
                  target="_blank"
                  href="https://github.com/Hasan-Rifat"
                  className="
                border-primary border-[1px] rounded-full text-primary p-2
                hover:bg-primary hover:text-[#fff] text-xl
                "
                >
                  <FaGithub className="text-sm md:text-[20px]" />
                </Link>
                <Link
                  target="_blank"
                  href="https://www.linkedin.com/in/dev-hasan-rifat"
                  className="
                border-primary border-[1px] rounded-full text-primary p-2
                hover:bg-primary hover:text-[#fff] text-xl
                "
                >
                  <FaLinkedinIn className="text-sm md:text-[20px]" />
                </Link>
                <Link
                  target="_blank"
                  href="https://www.upwork.com/freelancers/~01682b0c0a1e968d18"
                  className="
                border-primary border-[1px] rounded-full text-primary p-2
                hover:bg-primary hover:text-[#fff] text-xl
                "
                >
                  <SiUpwork className="text-sm md:text-[20px]" />
                </Link>
                <Link
                  target="_blank"
                  href="https://www.fiverr.com/developermrifat"
                  className="
                border-primary border-[1px] rounded-full text-primary p-2
                hover:bg-primary hover:text-[#fff] text-xl
                "
                >
                  <SiFiverr className="text-sm md:text-[20px]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
