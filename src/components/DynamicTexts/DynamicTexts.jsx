import { useEffect, useState } from "react";

const DynamicTexts = () => {
    let values = ["Web Developer", "Django Developer", "DSA Expert", "Great Improver", "ML Enthusiast"];
    const [holder, setHolder] = useState(0);
    const [index, setIndex] = useState(0); 
    const [typedText, setTypedText] = useState("");
    const [direction, setDirection] = useState(1);

    useEffect(()=>{
        const interval = setInterval(() => {
            if(index === 0 && direction === -1){
                setTypedText("");
                setIndex(0); 
                setDirection(1);
                setHolder(holder => (holder + 1) % values.length);
            }else if(index < values[holder].length){
                setIndex(index+direction);
                setTypedText(values[holder].slice(0, index + 1));
            }else if(index === values.length){
                // Pause for 2 seconds
                clearInterval(interval);
                setTimeout(() => {
                    setIndex(index - 1);
                    setDirection(-1);
                }, 2000)
            }
        }, 100); // typing speed
        return () => clearInterval(interval);
    }, [index, values, holder, direction]);

    return <div className="dynamic-txts">{typedText}</div>;
}

export default DynamicTexts;