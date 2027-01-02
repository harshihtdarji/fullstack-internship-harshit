import { useState } from "react"

function Navbar({ isDark, setIsDark}) {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <header className="bg-[#111827] text-white px-5 rounded-2xl h-16 border border-gray-50 mx-5 mb-5 relative">
            <nav className="flex justify-between items-center h-full">
                <h1 className="text-white text-base sm:text-xl font-bold whitespace-nowrap">Portfolio - Harshit Parmar</h1>
                <div className="flex gap-4 items-center">
                    <ul className={`${isOpen ? "flex" : "hidden"} md:flex gap-4 items-center text-gray-300 md:static md:flex-row flex-col absolute top-16 left-0 right-0 bg-[#111827] p-4 z-10`}>
                        <li className="hover:text-blue-400 transition-colors"><a href="#about">About</a></li>
                        <li className="hover:text-blue-400 transition-colors"><a href="#skills">Skills</a></li>
                        <li className="hover:text-blue-400 transition-colors"><a href="#projects">Projects</a></li>
                        <li className="hover:text-blue-400 transition-colors"><a href="#education">Education</a></li>
                        <li className="hover:text-blue-400 transition-colors"><a href="#contact">Contact</a></li>
                    </ul>
                    <label className="flex items-center cursor-pointer relative">
                        <input type="checkbox" checked={isDark} onChange={() => setIsDark(!isDark)} className="sr-only peer" />

                        <div className="w-11 h-6 bg-gray-500 rounded-full peer-checked:bg-white transition-colors"></div>

                        <div className="w-4 h-4 bg-white rounded-full absolute left-1 top-1 peer-checked:translate-x-5 peer-checked:bg-black transition-transform"></div>
                    </label>
                    <button className="md:hidden text-2xl cursor-pointer" onClick={() => setIsOpen(!isOpen)}>☰</button>
                </div>
            </nav>
        </header>
    )
}

export default Navbar