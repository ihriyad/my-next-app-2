"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Navbar = () => {
  const pathname = usePathname();
  const linkClass = (path) =>
    pathname === path
      ? "text-cyan-400 font-semibold"
      : "";

  const links = (
    <>
      <li>
        <Link href="/" className={linkClass("/")}>
          Home
        </Link>
      </li>
      <li>
        <Link href="/about" className={linkClass("/about")}>About</Link>
      </li>
      <li>
        <Link href="/dashboard" className={linkClass("/dashboard")}>Dashboard</Link>
      </li>
      <li>
        <Link href="/recipes" className={linkClass("/recipes")}>Recipes</Link>
      </li>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">My Next App 2</a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end">
        <a className="btn">Sign Up</a>
      </div>
    </div>
  );
};

export default Navbar;
