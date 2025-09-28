"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { SmoothCursor } from "../ui/smooth-cursor";
import { useRef } from "react";
import { VideoText } from "../ui/video-text";
// import { Button } from "./ui/button";

export default function Hero() {
  const handleClick = () => {
    // setShowDashboard(true)
    //
    window.location.href = "/dashboard";
  };
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    // <section className="w-full bg-slate-900 text-white">
    <div
      ref={heroRef}
      className=" w-full  flex max-w-9xl flex-col items-center justify-center cursor-none"
    >
      <Navbar />
      {/* <div className="absolute inset-y-0 left-0 h-full w-px bg-neutral-200/80 dark:bg-neutral-800/80"> */}
      {/* <div className="absolute top-0 h-40 w-px bg-gradient-to-b from-transparent via-blue-500 to-transparent" />
      </div> */}
      {/* <div className="absolute inset-y-0 right-0 h-full w-px bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute h-40 w-px bg-gradient-to-b from-transparent via-blue-500 to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px w-full bg-neutral-200/80 dark:bg-neutral-800/80">
        <div className="absolute mx-auto h-px w-40 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
      </div> */}
      <div className="px-4 py-10 md:py-20">
        <h1 className="relative z-10 mx-auto max-w-4xl text-center text-2xl font-bold text-slate-700 md:text-4xl lg:text-7xl dark:text-slate-300">
          {"From Coastal Chaos to Actionable Intelligence"
            .split(" ")
            .map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.1,
                  ease: "easeInOut",
                }}
                className="mr-2 inline-block"
              >
                {/* <VideoText src="https://cdn.magicui.design/ocean-small.webm"> */}
                {word}
                {/* </VideoText> */}
              </motion.span>
            ))}
        </h1>
        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 0.8,
          }}
          className="relative z-10 mx-auto max-w-xl py-4 text-center text-lg font-normal text-neutral-600 dark:text-neutral-400"
        >
          Our AI-powered platform transforms the chaos of citizen reports into verified, real-time hazard insights. 
          We provide the clarity your team needs for a faster,smarter response.


        </motion.p>
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.3,
            delay: 1,
          }}
          className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <Button
            onClick={handleClick}
            className=" inline-flex items-center justify-center rounded-md bg-blue-600 px-8 py-3 font-medium text-white shadow-lg transition-colors hover:bg-blue-700 cursor-none"
          >
            Go to Dashboard
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Link
            href="#features"
            className="inline-flex items-center justify-center  transform rounded-lg border border-gray-300 bg-white px-6 py-2 font-medium text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 dark:border-gray-700 dark:bg-black dark:text-white dark:hover:bg-gray-900 cursor-none"
          >
            Learn More
          </Link>
        </motion.div>
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.3,
            delay: 1.2,
          }}
          className="relative z-10 mt-20 rounded-3xl border border-neutral-200 bg-neutral-100 p-4 shadow-md dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="w-full overflow-hidden rounded-xl border border-gray-300 dark:border-gray-700 ">
            <img
              src="https://res.cloudinary.com/dd3wlco6o/image/upload/v1758691518/Screenshot_2025-09-24_105454_dqhtu5.png"
              alt="Maps and Data Visualization"
              className="aspect-[16/9] h-auto w-full object-cover cursor-none"
              height={1000}
              width={1000}
            />
          </div>
        </motion.div>
      </div>
      <SmoothCursor containerRef={heroRef} />
    </div>
    // </section>
  );
}

const Navbar = () => {
  return (
    <nav className="flex w-full items-center justify-between  px-4 py-4 ">
      <div className="flex items-center gap-2">
        <div className="size-7 rounded-full bg-gradient-to-br from-violet-500 to-pink-500" />
        <h1 className="text-base font-bold md:text-2xl">Sagar Setu</h1>
      </div>
      <button className="w-24 transform rounded-lg bg-black px-6 py-2 font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-800 md:w-32 dark:bg-white dark:text-black dark:hover:bg-gray-200">
        Login
      </button>
    </nav>
  );
};
