import Image from "next/image";
import React, { useState } from "react";
import { useTheme } from "next-themes";
import dynamic from "next/dynamic";
import { BsGithub } from "react-icons/bs";

import one from "../../images/portfolio/1.png";
import two from "../../images/portfolio/2.png";
import three from "../../images/portfolio/3.png";
import four from "../../images/portfolio/4.png";
import five from "../../images/portfolio/5.png";
import six from "../../images/portfolio/6.png";
import seven from "../../images/portfolio/7.png";
import eight from "../../images/portfolio/8.png";
import nine from "../../images/portfolio/9.png";
import ten from "../../images/portfolio/10.png";

type WorkProps = {};

const Work: React.FC<WorkProps> = () => {
  const works = [
    {
      id: 1,
      url: "https://www.neokai.io",
      title: "Neokai — AI SaaS Platform",
      categories: ["AI", "SaaS"],
      technology: ["Next.js", "Node.js", "MongoDB", "AI Integration"],
      descriptions:
        "A modern AI-powered SaaS platform built for real-world business use. Features include user authentication, a clean dashboard, and AI-driven functionality integrated via API.",
      fullStack: true,
      img: one,
    },
    {
      id: 2,
      url: "https://www.ambedkargpt.in",
      title: "AmbedkarGPT — AI Chat Platform",
      categories: ["AI"],
      technology: ["Next.js", "Node.js", "OpenAI API", "MongoDB", "Prisma"],
      descriptions:
        "An AI-powered question-answering platform built for a specific knowledge domain. Users can ask questions and get intelligent, context-aware responses powered by large language models.",
      fullStack: true,
      img: two,
      githubUrl: "https://github.com/Hasan-Rifat/ambedkargpt",
    },
    {
      id: 3,
      url: "https://www.hirozluxcapital.com",
      title: "Hiroz Lux Capital — Financial Platform",
      categories: ["Business"],
      technology: ["Next.js", "Tailwind CSS", "Node.js"],
      descriptions:
        "A professional financial services website built for a real client. Clean design, fast performance, and fully mobile-responsive — built to establish trust and credibility.",
      fullStack: true,
      img: three,
      githubUrl: "https://github.com/Hasan-Rifat/hiroz-lux-capital",
    },
    {
      id: 4,
      url: "https://photomaxxer-front-amber.vercel.app",
      title: "Photomaxxer — Photo Editing SaaS",
      categories: ["SaaS"],
      technology: ["Next.js", "Node.js", "REST API"],
      descriptions:
        "A SaaS platform for professional photo editing services. Features include service listing, order management, and a clean modern UI optimized for conversion.",
      fullStack: true,
      img: four,
      githubUrl: "https://github.com/Hasan-Rifat/photomaxxer",
    },
    {
      id: 5,
      url: "https://www.revenuegpt.in",
      title: "RevenueGPT — AI Revenue Platform",
      categories: ["AI"],
      technology: ["Next.js", "Node.js", "OpenAI API"],
      descriptions:
        "An AI-powered platform that helps businesses track and optimize their revenue streams using intelligent insights and interactive data visualization.",
      fullStack: true,
      img: five,
      githubUrl: "https://github.com/Hasan-Rifat/revenuegpt",
    },
    {
      id: 6,
      url: "https://doctors-portal-2f74a.web.app",
      title: "Doctors Portal — Healthcare System",
      categories: ["Healthcare"],
      technology: ["React.js", "Node.js", "MongoDB", "Firebase Auth"],
      descriptions:
        "A full-stack healthcare appointment system where patients can book appointments, doctors can manage schedules, and secure authentication is handled via Firebase.",
      fullStack: true,
      img: six,
      githubClientUrl: "https://github.com/Hasan-Rifat/doctors-protal-client",
      githubServerUrl: "https://github.com/Hasan-Rifat/doctors-protal-server",
    },
    {
      id: 7,
      url: "https://www.bahumatgpt.in",
      title: "BahumatGPT — Political AI Platform",
      categories: ["AI"],
      technology: ["Next.js", "Node.js", "OpenAI API", "Machine Learning"],
      descriptions:
        "An agentic AI platform for political consultancy firms. Tracks real-time voter sentiment, analyzes debates and speeches, and converts public opinion data into actionable political strategies and winning majorities.",
      fullStack: true,
      img: seven,
      // githubClientUrl: "Private (Client Project)",
    },
    {
      id: 8,
      url: "https://www.rssgpt.in/en",
      title: "RSSGPT — AI Ideology Research Platform",
      categories: ["AI"],
      technology: ["Next.js", "Node.js", "OpenAI API", "i18n"],
      descriptions:
        "A non-partisan academic AI platform for understanding and articulating RSS ideology. Users can explore political philosophy, craft narratives in a leader's tone, and access AI-powered historical and cultural analysis.",
      fullStack: true,
      img: eight,
      // githubClientUrl: "Private (Client Project)",
    },
    {
      id: 9,
      url: "https://hiroz-predictive-engine.vercel.app",
      title: "Hiroz Predictive Engine — AI Asset Analysis Tool",
      categories: ["AI"],
      technology: [
        "Next.js",
        "Claude API",
        "GPT-3.5",
        "Gemini Vision",
        "Node.js",
      ],
      descriptions:
        "A confidential AI-powered financial analysis dashboard for Hiroz Lux Capital. Analyzes collectible assets (watches, art, real estate) using multiple AI models to generate liquidity scores, risk matrices, and financing recommendations.",
      fullStack: true,
      img: nine,
      // githubClientUrl: "Private (Client Project)",
    },
    {
      id: 10,
      url: "https://go.coffeecups.com.pl",
      title: "CoffeeCups — B2B E-Commerce Platform",
      categories: ["Business"],
      technology: [
        "Next.js",
        "Node.js",
        "PrestaShop Integration",
        "Polish (i18n)",
      ],
      descriptions:
        "A full B2B e-commerce platform for a Polish coffee cup brand. Features corporate ordering, laser engraving customization, bulk pricing tiers, B2B lead generation forms, and full EU delivery integration.",
      fullStack: true,
      img: ten,
      // githubClientUrl: "Private (Client Project)",
    },
  ];

  const [search, setSearch] = useState<string>("all");
  const { theme } = useTheme();

  const data = works.map((work) =>
    work?.categories.map((item) => item.toLowerCase()),
  );
  const allCategory: any = new Set(data.flat());
  const unique = ["all", ...allCategory].sort();

  return (
    <section id="work" className="py-[100px] dark:bg-[#212428] bg-[#ebf1f6]">
      <div className="lg:container mx-auto px-[5%] py-[0.5%] relative">
        <div className="text-center mb-10">
          <h5
            className="font-semibold text-primary 
            text-base leading-9 capitalize mb-2"
          >
            My Work
          </h5>
          <h2
            className="
            xl:text-4xl
            lg:text-[32px] lg:leading-[44px]
            md:text-[24px] md:leading-[40px]
            text-[22px] leading-[36px] 
            dark:text-[#fff] text-secondary font-extrabold"
          >
            <span className="dark:text-primary"> Recent</span> Projects
          </h2>
        </div>
        {/* portfolio categories */}
        <div className="text-center sm:text-left sm:flex sm:flex-wrap justify-center mb-10 max-w-[45%] mx-auto dark:bg-[#181a1d] bg-[#fff]  shadow-xl rounded-xl py-2   ">
          {theme === "dark" && (
            <div>
              <div className="absolute top-0 right-0 2xl:-right-10 h-[232px] w-[232px] rounded-[50%] opacity-50 blur-[115px] bg-[#7f11e0] z-10"></div>
              <div className="absolute bottom-0 -left-2 2xl:-left-10 h-[232px] w-[232px] rounded-[50%] opacity-50 blur-[115px] bg-[#ff5832] z-10"></div>
            </div>
          )}
          {unique.map((item) => (
            <div className=" py-1 px-3 z-50" key={item}>
              <button
                onClick={() => setSearch(item)}
                className={` text-sm px-4 py-1 uppercase font-bold 
         rounded-lg
         ${item === search && " bg-primary text-[#fff]"}
         ${item !== search && " dark:text-[#fff] text-[#1f1f1f]"}
        `}
              >
                {item}
              </button>
            </div>
          ))}
        </div>
        {/* portfolios */}
        <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 gap-8">
          {works
            .filter((item) => {
              if (search === "all") {
                return item;
              } else if (
                item?.categories
                  .map((item) => item.toLowerCase())
                  .includes(search)
              ) {
                return item;
              }
            })
            .map((item) => (
              <div
                key={item?.id}
                className={`dark:bg-[#21242f]  dark:text-[#fff] overflow-hidden group grid h-full w-full items-center  shadow-lg shadow-indigo-500/40 dark:shadow-[0_0_50px_0_rgba(0,0,0,0.5)] relative
          hover:translate-y-[-10px] transition duration-500 
          z-[99] rounded-tl-[8px] rounded-tr-[8px] 
          `}
              >
                <div className="h-[260px] w-full overflow-hidden ">
                  <Image
                    src={item?.img ?? ""}
                    className="rounded-xl w-full min-h-full"
                    alt="portfolio"
                  />
                </div>

                <div className="relative p-6 flex flex-col gap-3 w-full z-10 bg-[#212430] rounded-bl-[8px] rounded-br-[8px]">
                  <h3 className="text-sm font-semibold text-[#fff] ">
                    {item?.title}
                  </h3>
                  <p className="text-xs text-[#adb5bd] leading-5">
                    {item?.descriptions}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {item?.technology.map((tech, i) => (
                      <span
                        key={i}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-primary/20 text-primary font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3 mt-2 flex-wrap">
                    <a
                      href={item?.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className=" bg-primary hover:bg-primary/80 text-[#fff] font-medium p-1.5 px-5 rounded-[50px] text-xs"
                    >
                      Live Demo
                    </a>
                    {(item as any)?.githubUrl && (
                      <a
                        href={(item as any).githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className=" bg-[#fff0] hover:bg-primary text-[#fff] font-medium border border-primary p-1.5 px-5 rounded-[50px] text-xs flex items-center gap-1.5"
                      >
                        <BsGithub /> GitHub
                      </a>
                    )}
                    {(item as any)?.githubClientUrl && (
                      <a
                        href={(item as any).githubClientUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className=" bg-[#fff0] hover:bg-primary text-[#fff] font-medium border border-primary p-1.5 px-5 rounded-[50px] text-xs flex items-center gap-1.5"
                      >
                        <BsGithub /> Client
                      </a>
                    )}
                    {(item as any)?.githubServerUrl && (
                      <a
                        href={(item as any).githubServerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className=" bg-[#fff0] hover:bg-primary text-[#fff] font-medium border border-primary p-1.5 px-5 rounded-[50px] text-xs flex items-center gap-1.5"
                      >
                        <BsGithub /> Server
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default dynamic(() => Promise.resolve(Work), { ssr: false });
