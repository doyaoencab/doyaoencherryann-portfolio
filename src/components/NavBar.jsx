import { useEffect } from "react";
export const NavBar = ({menuOpen, setMenuOpen}) => {

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
    }, [menuOpen]);

    return (
        <nav className="fixed top-0 w-full z-40 bg-[rgba(10, 10, 10, 0.8 )] backdrop-blur-lg border-b border-white/10 shadow-lg">
            <div className="max-w-5xl mx-auto px-4"> 
                <div className="flex justify-between items-center h-16">
                    <a href="#home" className="font-georgia text-xl font-bold text-black">
                        C<span className="text-pink-500/30">BD</span>
                    </a>

                    {/*for mobile menu*/}
                    <div className="w-7 h-5 relative cursor-pointer z-40 md:hidden" onClick={() => setMenuOpen((prev) => !prev)}>
                        &#9776; {/*hamburger menu*/}
                    </div>

                    {/*for desktop menu*/}
                    <div className="font-bold hidden md:flex items-center space-x-8"> {/*desktop menu*/}
                        <a href="#home" className="text-black hover:text-red transition-colors"> 
                            Home 
                        </a>
                        <a href="#about" className="text-black hover:text-red transition-colors"> 
                            About 
                        </a>
                        <a href="#projects" className="text-black hover:text-red transition-colors"> 
                            Projects 
                        </a>
                        <a href="#contacts" className="text-black hover:text-red transition-colors"> 
                            Contact 
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
}