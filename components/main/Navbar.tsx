import { Socials } from "@/constants";
import { withBasePath } from "@/utils/assetPath";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div className="w-screen md:w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001417] backdrop-blur-md z-50 px-10 m-0 max-w-[1855px] items-center rounded-full">
      <div className="w-full h-full flex flex-row items-center justify-between m-auto px-[0px] md:px-[10px]">
        <Link href="/" className="h-auto w-auto flex flex-row items-center">
          <div className="h-[40px] w-[40px] rounded-full overflow-hidden border border-[#7042f88b]">
            <Image
              src={withBasePath("/assets/pranav.png")}
              alt="logo"
              width={150}
              height={150}
              className="cursor-pointer hover:animate-spin object-cover h-full w-full"
            />
          </div>

          <span className="font-bold ml-[10px] block text-gray-300 z-50 md:text-lg text-xl">
            Pranav Arun
          </span>
        </Link>

        <div className="hidden w-3/6 lg:w-1/3 h-full md:flex flex-row items-center justify-between md:mx-auto lg:pr-12">
          <div className="flex items-center justify-between w-full h-auto border border-[#7042f861] bg-[#0300145e] mr-[15px] px-[20px] py-[10px] rounded-full text-gray-200">
            <a href="#about" className="cursor-pointer hover:text-white transition-colors">
              About me
            </a>
            <a href="#skills" className="cursor-pointer hover:text-white transition-colors">
              Skills
            </a>
            <a href="#experience" className="cursor-pointer hover:text-white transition-colors">
              Experience
            </a>
            <a href="#projects" className="cursor-pointer hover:text-white transition-colors">
              Projects
            </a>
          </div>
        </div>

        <div className="flex flex-row gap-5 text-white">
          {Socials.map((social) => (
            <a
              href={social.link}
              key={social.name}
              target="_blank"
              rel="noopener noreferrer">
              <Image
                src={withBasePath(social.src)}
                alt={social.name}
                key={social.name}
                width={24}
                height={24}
                className="cursor-pointer hover:animate-spin"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
