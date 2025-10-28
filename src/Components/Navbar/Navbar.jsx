import React from "react";
import { IoSearch } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa";
import logo from "../../assets/daraz-logo.png";

const Navbar = () => {


    return (
        <nav className="bg-[#f85606] text-white font-sans ">
            {/*  Top Menu */}
            <div className="max-w-7xl mx-auto px-4 py-1 text-xs flex justify-end gap-5">
                <a href="#" className="hover:underline">SAVE MORE ON APP</a>
                <a href="#" className="hover:underline">BECOME A SELLER</a>
                <a href="#" className="hover:underline">HELP & SUPPORT</a>
                <a href="#" className="hover:underline">LOGIN</a>
                <a href="#" className="hover:underline">SIGN UP</a>
                <a href="#" className="hover:underline">বাংলা</a>
            </div>

            {/*  Main Navbar */}
            <div className="max-w-6xl mx-auto px-4 py-5 flex items-center gap-10 ">
                {/* Logo */}
                <img src={logo} alt="Daraz Logo" className="w-32 md:w-40" />

                {/* Search Bar */}
                <section className="flex-grow flex items-center bg-white rounded-md overflow-hidden max-w-2xl">
                    <input
                        className="w-full p-3 border-none outline-none text-sm text-gray-800 placeholder-gray-500"
                        type="text"
                        placeholder="Search in Daraz"
                    />
                    <button className="bg-[#f57224] p-3 hover:bg-opacity-90 transition-colors flex items-center justify-center">
                        <IoSearch className="text-white text-xl" />
                    </button>
                </section>

                {/* Cart Icon (light gap after search bar) */}
                <div className="ml-5 ">  
                    <FaShoppingCart className="text-white text-2xl" />
                </div>
            </div>

        </nav>
    );
};

export default Navbar;
