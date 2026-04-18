export const Contact = () => {
    return (
        <section id="contacts" className="min-h-screen flex flex-col items-center justify-center py-10">
           <div className="text-center z-10 px-4">
                <h1 className="text-5xl font-bold mb-8 bg-gradient-to-r from-pink-300 via-fuchsia-300 to-purple-300 bg-clip-text text-transparent leading-normal">
                Contact Me!
                </h1>
                <p className="font-sans text-2xl py-3">
                    Feel free to connect with me via any of these channels:
                </p>
           </div>

           <div className="font-sans text-xl grid grid-cols-1 md:grid-cols-2 gap-30">
            <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                <p className="text-left">
                    <strong>Mobile Number: </strong> 0969-255-6169
                </p>
                
            </div>
                <div className="rounded-xl p-8 hover:-translate-y-1 transition-all">
                    <p className="text-left">
                        <strong>Telephone Number: </strong> 8570 9080
                    </p>
                </div>
           </div>
           <div className="font-sans text-xl grid grid-cols-1 md:grid-cols-2 gap-30">
            <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                <p className="text-left">
                    <strong>Email: </strong> 
                    <a href="mailto:cbd7242@students.uc-bcf.edu.ph" target="_blank" rel="noopener noreferrer" className="text-pink-500/80 hover:underline">
                        cbd7242@students.uc-bcf.edu.ph
                    </a>
                </p>
            </div>
                <div className="rounded-xl p-8 hover:-translate-y-1 transition-all">
                    <p className="text-left">
                        <strong>Facebook: </strong> 
                        <a  href="https://www.facebook.com/doyaoencherryann" target="_blank" rel="noopener noreferrer" className="text-pink-500/80 hover:underline">
                            Cherry Ann Biba Doyaoen
                        </a>
                    </p> 
                </div>
           </div>
        </section>
    )
}