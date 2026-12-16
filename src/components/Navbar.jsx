
import { useState } from "react";
import { Link } from "react-router-dom";


function Navbar() {
  const [active, setActive] = useState("Home");

  // const links = ["home", "cbout", "cervices", "contact", "compony","projects"];
  const links = [
    <Link to="/" className=''>Home</Link>
    ,
    <Link to="/about" className=''>About</Link>
    ,
    <Link to="/services" className=''>Services</Link>
    ,
    <Link to="/compony" className=''>Compony</Link>,
    <Link to="/projects" className=''>projects</Link>,
    <Link to="/comments" className=''>Comments</Link>
    ,
  ];

  return (
    <nav className="w-full px-6 py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between bg-[#111] border border-purple-500/40 rounded-full px-8 py-3 shadow-lg shadow-purple-500/10">

        <h1 className="text-2xl font-bold text-white">
          <span className="text-purple-500">♛</span> DIYOR 3146
        </h1>

        <div className="flex items-center gap-2">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => setActive(link)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${active === link
                ? "bg-purple-700 text-white"
                : "text-gray-300 hover:bg-purple-500/20"
                }`}
            >
              {link}
            </button>
          ))}
        </div>

        <button className="text-white text-2xl bg-white/10 rounded-full w-12 h-12 hover:bg-purple-700 transition">
          ☾
        </button>

      </div>
    </nav>
  );
}

export default Navbar;
