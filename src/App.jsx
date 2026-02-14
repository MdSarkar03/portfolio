import React from "react";
import { FaXTwitter, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa6";

const iconStyle =
  "text-gray-400 text-2xl transition-all duration-300 ease-in-out hover:-translate-y-1.25 hover:opacity-90";

const App = () => {
  return (
    <div className="bg-gray-950 flex items-center justify-center flex-col min-h-screen gap-25 p-2">
      <div className="font-bold text-right">
        <h1 className="font-[Verdana] text-gray-500 text-4xl mb-2">
          Hi, I'm Mangaldeep Sarkar
        </h1>
        <h3 className="font-[cursive] text-slate-600 text-2xl">
          Software Developer
        </h3>
      </div>

      <div className="text-center">
        <p className="font-[cursive] font-bold text-indigo-900 text-lg underline">
          FIND ME
        </p>

        <div className="flex justify-center gap-10 p-5">
          <a
            className={iconStyle}
            href="https://x.com/ImMdSarkar"
            target="_blank"
          >
            <FaXTwitter />
          </a>
          <a
            className={iconStyle}
            href="https://linkedin.com/in/mangaldeep-sarkar/"
            target="_blank"
          >
            <FaLinkedin />
          </a>
          <a
            className={iconStyle}
            href="https://github.com/MdSarkar03"
            target="_blank"
          >
            <FaGithub />
          </a>
          <a className={iconStyle} href="mailto:m.sarkar2026@gmail.com">
            <FaEnvelope />
          </a>
        </div>
      </div>
    </div>
  );
};

export default App;
