import { useEffect, useState } from "react"

export const LoadingScreen = ({onComplete}) => {
    const [text, setText] = useState("");
    const fullText ="<Hello World! />";

    useEffect (() => {
        let index = 0;
        const interval = setInterval(() => {
            setText(fullText.substring(0, index))
            index++;

            if (index > fullText.length) {
                clearInterval(interval);

                setTimeout(() => {
                    onComplete();
                }, 1000);
            }
        }, 100);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
    
        <div className="fixed inset-0 z-50 bg-pink-100 text-black flex flex-col items-center justify-center">
            <div className="mb-4 text-4xl font-serif font-bold"> {/*div for the typewriter text*/}
            {text} <span className="animate-blink ml-1"> | </span>
            </div>

            <div className="w-[200px] h-[2px] bg-white-800 rounded relative overflow-hidden"> {/*div for the progress bar */}
                <div className="w-[40%] h-full bg-red-400 shadow-[0_0_15px_#3b82f6] animate-loading-bar"> {/*div for actual animation*/}

                </div>

            </div>
        </div>
    )
}