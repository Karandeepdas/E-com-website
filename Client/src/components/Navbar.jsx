import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.jpg";
import { useState } from "react";

export default function Navbar() {
  const location=useLocation();
  const swtc = location.pathname.slice(1).toUpperCase();
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img src={logo} className="h-8" alt="Logo" />
            <ul className="hidden lg:flex items-center gap-6">
              {["SHOES", "CLOTHES", "ELECTRONICS", "FURNITURE", "MISCELLANEOUS"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to={`/${item.toLowerCase()}`}
                      className={`text-sm font-medium ${swtc==item?"text-blue-500":"text-black"} hover:text-gray-700`}
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
          <div className="flex items-center space-x-4">
            <Link
              to="/cart"
              className="inline-flex items-center gap-1 p-2 hover:bg-gray-100 rounded-lg text-black"
            >
              <svg
                className="w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 4h1.5L9 16h8m-8 0a2 2 0 100 4 2 2 0 000-4zm8 0a2 2 0 100 4 2 2 0 000-4zm-8.5-3h9.25L19 7H7.312"
                />
              </svg>
              <span className="hidden sm:block text-sm">My Cart</span>
            </Link>

            <button
              type="button"
              className="inline-flex items-center gap-1 p-2 hover:bg-gray-100 rounded-lg text-black"
            >
              <svg
                className="w-5 h-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 17v1a1 1 0 001 1h8a1 1 0 001-1v-1a3 3 0 00-3-3h-4a3 3 0 00-3 3Zm8-9a3 3 0 11-6 0 3 3 0 016 0Z"
                />
              </svg>
              <span className="hidden sm:block">Account</span>
              <svg
                className="w-4 h-4 text-gray-600"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m19 9-7 7-7-7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
