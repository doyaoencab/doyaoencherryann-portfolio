export const About = () => {

    const frontendSkills = [
        "React", 
        "TailwindCSS"
    ];


    const backendSkills = [
        "Java", 
        "MySQL",
        "Node.js"
    ];

    return (
        <section id="about" className="min-h-screen py-20">
            <div className="max-w-3xl mx-auto px-4 text-center">
                <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-pink-300 via-fuchsia-300 to-purple-300 bg-clip-text text-transparent leading-normal">
                    About Me
                </h2> 

                <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                    <p className="font-sans mb-6">
                       I’m passionate about exploring technology beyond the classroom, especially in web development and network security. I enjoy solving problems step by step, refining designs for clarity, and creating projects that are both practical and visually engaging. Outside of coding, I value continuous learning and finding creative ways to apply my skills to real-world challenges.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4 text-left">
                                Frontend
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {frontendSkills.map((tech, key) => (
                                    <span key={key} className="font-sans bg-pink-500/30 py-1 px-3 rounded-full text-sm hover:bg-pink-500/10 hover:shadow-[0_2px_8px_rgba(59, 130, 2246, 0.2)] transition">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4 text-left">
                                Backend
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {backendSkills.map((tech, key) => (
                                    <span key={key} className="font-sans bg-pink-500/30 py-1 px-3 rounded-full text-sm hover:bg-pink-500/10 hover:shadow-[0_2px_8px_rgba(59, 130, 2246, 0.2)] transition">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4 text-left">
                            Education
                        </h3>
                        <div className="font-sans">
                            <li className="text-left">
                                <strong>
                                    B.S. in Information Technology 
                                    <br />Major in Network and Security
                                </strong>
                                <p>
                                    University of the Cordilleras
                                    <br /> Expected Graduation: 2027
                                </p>
                            </li>
                        </div>
                        <div className="font-sans">
                            <li className="text-left">
                                <strong>
                                    Humanities and Social Sciences
                                </strong>
                                <p>
                                    University of the Cordilleras - SHS (2027)
                                </p>
                            </li>
                        </div>
                    </div>
                    <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                        <h3 className="text-xl font-bold mb-4 text-left">
                            Work Experience
                        </h3>
                        <li className="text-left font-sans">
                            <strong>
                                Sales Clerk
                            </strong>
                            <p>
                                Skyworld Commercial Center 
                                <br /> 2022-2024
                            </p>
                        </li>
                    </div>
                </div>
            </div>
</section>

    );
};