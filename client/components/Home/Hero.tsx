"use client";
import React, { useState, useEffect } from "react";

import heroLeftImg from "../../images/aboutme.svg";
import Image from "next/image";
import {
  FaLinkedinIn,
  FaGithub,
  FaTwitter,
  FaFacebookF,
  FaStar,
  FaCheckCircle,
} from "react-icons/fa";
import { SiUpwork, SiFiverr } from "react-icons/si";
import Link from "next/link";

const titles = [
  "Full Stack Developer",
  "MERN Stack Specialist",
  "Next.js Expert",
  "AI App Developer",
];

type HeroProps = {};

const Hero: React.FC<HeroProps> = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setTitleIndex((prev) => (prev + 1) % titles.length);
        setIsFading(false);
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className={`min-h-screen sm:pt-0 sm:pb-0 pt-20 pb-10 flex items-center  border-b-[1px] dark:border-accent border-[#0000] dark:bg-[#212428] bg-[#ebf1f6] overflow-hidden`}
    >
      <div className="xl:container mx-auto px-[5%] py-[0.5%] ">
        <div className="md:grid md:grid-cols-8 gap-10 xl:gap-10 2xl:gap-20 md:items-center">
          <div className="md:col-span-4  dark:bg-[#181a1d]  bg-[#fff] p-16 rounded-xl shadow-xl">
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
            <span className="inline-block mb-4 px-4 py-1.5 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/20">
              Available for Remote Work
            </span>
            {/* <div className="flex flex-wrap gap-3 mb-4">
              <a
                href="https://www.fiverr.com/developermrifat"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 transition-colors"
              >
                <SiFiverr className="w-3.5 h-3.5" />
                Fiverr Level 2 &nbsp;·&nbsp; ⭐ 4.9 &nbsp;·&nbsp; 37 Reviews
              </a>
              <a
                href="https://www.upwork.com/freelancers/~01682b0c0a1e968d18"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold rounded-full bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 transition-colors"
              >
                <SiUpwork className="w-3.5 h-3.5" />
                Upwork &nbsp;·&nbsp; 100% Job Success
              </a>
            </div> */}
            <h5
              className="
            md:text-base
            text-sm
            dark:text-[#fff] text-[#212428] font-semibold"
            >
              <span className="">Hello, I&apos;m</span>{" "}
              <span className="dark:text-primary">Hasan Rifat</span>
            </h5>
            <h2
              className="
            xl:text-4xl
            lg:text-[32px] lg:leading-[44px]
            md:text-[24px] md:leading-[40px]
            text-[22px] leading-[36px] 
            dark:text-[#fff] text-secondary font-extrabold min-h-[52px]
            transition-all duration-300 ease-in-out"
              style={{
                opacity: isFading ? 0 : 1,
                transform: isFading ? "translateY(8px)" : "translateY(0)",
              }}
            >
              <span className="dark:text-primary">{titles[titleIndex]}</span>
              <span className="dark:text-primary animate-pulse">|</span>
            </h2>

            <p
              className="dark:text-[#e2e8f0] text-[#212428]
            lg:text-[20px] leading-[26px] sm:leading-8 
            md:text-[18px] 
            sm:text-[16px]  py-[20px] sm:pt-[20px] sm:pb-[25px]
            text-[14px] 
            "
            >
              I build fast, scalable, and modern web applications that solve
              real business problems — from AI-powered platforms to SaaS
              products and business websites.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <div className=" flex items-center gap-2  ">
                <a href="#work" className="btn">
                  View My Work
                </a>
                <a href="#contact" className="btn">
                  Hire Me
                </a>
              </div>
              <div className="flex gap-2 ">
                <Link
                  target="_blank"
                  href="https://github.com/Hasan-Rifat"
                  className="
                border-primary border-[1px] rounded-full text-primary p-2 md:p-1.5
                hover:bg-primary hover:text-[#fff] text-xl
                "
                >
                  <FaGithub className="text-sm md:text-[20px]" />
                </Link>
                <Link
                  target="_blank"
                  href="https://www.linkedin.com/in/dev-hasan-rifat"
                  className="
                border-primary border-[1px] rounded-full text-primary p-2 md:p-1.5
                hover:bg-primary hover:text-[#fff] text-xl
                "
                >
                  <FaLinkedinIn className="text-sm md:text-[20px]" />
                </Link>
                <Link
                  target="_blank"
                  href="https://www.upwork.com/freelancers/~01682b0c0a1e968d18"
                  className="
                border-primary border-[1px] rounded-full text-primary p-2 md:p-1.5
                hover:bg-primary hover:text-[#fff] text-xl
                "
                >
                  <SiUpwork className="text-sm md:text-[20px]" />
                </Link>
                <Link
                  target="_blank"
                  href="https://www.fiverr.com/developermrifat"
                  className="
                border-primary border-[1px] rounded-full text-primary p-2 md:p-1.5
                hover:bg-primary hover:text-[#fff] text-xl
                "
                >
                  <SiFiverr className="text-sm md:text-[20px]" />
                </Link>
                {/* <Link
                  target="_blank"
                  href="https://twitter.com/DevHasan_Rifat"
                  className="
                border-primary border-[1px] rounded-full text-primary p-2 md:p-1.5
                hover:bg-primary hover:text-[#fff] text-xl
                "
                >
                  <FaTwitter className="text-sm md:text-[20px]" />
                </Link>
                <Link
                  target="_blank"
                  href="https://www.facebook.com/Dev.Hasan.Rifat"
                  className="
                border-primary border-[1px] rounded-full text-primary p-2 md:p-1.5
                hover:bg-primary hover:text-[#fff] text-xl
                "
                >
                  <FaFacebookF className="text-sm md:text-[20px]" />
                </Link> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;
