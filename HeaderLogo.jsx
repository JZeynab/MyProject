import React, { useState } from "react";
import Logo from "../assets/media/logo-digikala.svg";

export default function HeaderLogo() {
  const [filterText, setFilterText] = useState("");
  const [isFocus, setIsFocus] = useState(false);
  return (
    <div className="flex flex-row justify-between p-2">
      <div className=" flex flex-row w-5/6">
        <div className="hidden md:flex w-1/6  items-center">
          <img src={Logo} alt="Logo Digikala" />
        </div>

        <div className="w-full  md:w-2/4 mr-8">
          <form className="relative">
            <div
              className="flex items-center h-10 border border-gray-400 rounded-lg overflow-hidden 
                      bg-gray-100 focus-within:bg-white 
                        focus-within:border-b-0 focus-within:rounded-bl-none focus-within:rounded-br-none"
            >
              <div className="p-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-4.35-4.35M9 17a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"
                  />
                </svg>
              </div>
              <input
                type="text"
                placeholder="جستجو"
                className="text-right outline-none px-3 py-1 text-sm w-full bg-transparent"
                onFocus={() => setIsFocus(true)}
                onBlur={() => setIsFocus(false)}
                onChange={(e) => {
                  setFilterText(e.target.value);
                }}
              />
            </div>
            <div
              className={`${
                isFocus ? "block" : "hidden"
              } bg-white border border-t-0 rounded-b-lg border-gray-400 p-2 absolute z-[9999] w-full top-full left-0 shadow-lg`}
            >
              {filterText}
            </div>
          </form>
        </div>
      </div>

      <div className="hidden md:flex w-1/4 justify-end items-center space-x-4 space-x-reverse text-sm text-gray-700">
        <span className="cursor-pointer hover:text-black">ورود</span>

        <span className="text-gray-400">|</span>
        <span className="cursor-pointer hover:text-black">ثبت‌نام</span>
        <span className="text-gray-400">|</span>
        <span className="flex items-center cursor-pointer hover:text-black">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 ml-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 7M7 13l-1.35 2.7a1 1 0 0 0 .9 1.5h12.2a1 1 0 0 0 .9-1.5L17 13M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"
            />
          </svg>
          سبد خرید
        </span>
      </div>
    </div>
  );
}