"use client";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navbarItems = [
        "Home", "About", "Experience", "Projects", "Skills", "Certificates", "Contact",
    ];

    const openPreview = () => {
        setIsOpen(false);
        window.open('/assets/resume/resume.pdf', '_blank', 'noopener,noreferrer');
    };

    return (
        <>
            <nav className="hidden lg:grid grid-cols-3 items-center w-full">
                <div className="flex items-center">
                    <div className="w-9 h-9 rounded-full bg-cyan-950 text-white flex items-center justify-center font-bold text-lg">
                        RY
                    </div>
                </div>

                <div className="flex justify-center">
                    <ul className="flex items-center gap-8 px-6 py-3 rounded-full bg-white/70 backdrop-blur-xl border border-slate-300">
                        {navbarItems.map((item) => (
                            <li key={item}>
                                <a
                                    href={`#${item.toLowerCase()}`}
                                    className="text-sm text-slate-600 hover:text-slate-900 transition-colors duration-200"
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex justify-end items-center gap-4">
                    <a
                        href="https://github.com/Reyyzzz24"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-full border border-slate-300 bg-white/70 backdrop-blur-xl flex items-center justify-center text-slate-700 hover:text-slate-900 transition"
                        aria-label="GitHub"
                    >
                        <FaGithub size={18} />
                    </a>
                    <button
                        onClick={openPreview}
                        className="px-5 py-2 rounded-full bg-cyan-950 text-white text-sm hover:opacity-90 transition"
                    >
                        Download CV
                    </button>
                </div>
            </nav>

            <nav className="flex lg:hidden items-center justify-between w-full px-6 py-4">
                <span className="text-3xl font-bold text-slate-900">RY</span>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-10 h-10 rounded-full border border-slate-300 bg-white/70 backdrop-blur-xl flex items-center justify-center text-slate-700"
                >
                    {isOpen ? "✕" : "☰"}
                </button>
            </nav>

            <div className={`lg:hidden overflow-hidden transition-all duration-300 px-5 ${isOpen ? "max-h-[600px] opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"}`}>
                <div className="bg-white/90 backdrop-blur-xl border border-slate-200 rounded-3xl p-6">
                    <ul className="flex flex-col gap-4">
                        {navbarItems.map((item) => (
                            <li key={item} className="border-b border-slate-100 last:border-0 pb-2">
                                <a
                                    href={`#${item.toLowerCase()}`}
                                    onClick={() => setIsOpen(false)}
                                    className="block text-base font-medium text-slate-700 hover:text-cyan-700 transition"
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <a
                        href="https://github.com/Reyyzzz24"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsOpen(false)}
                        className="w-full mt-6 py-3 rounded-2xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                    >
                        <FaGithub size={18} />
                        GitHub
                    </a>

                    <button
                        onClick={openPreview}
                        className="w-full mt-3 py-3.5 rounded-2xl bg-cyan-950 text-white text-sm font-semibold hover:bg-cyan-900 transition-colors"
                    >
                        Download CV
                    </button>
                </div>
            </div>
        </>
    );
};

export default Navbar;