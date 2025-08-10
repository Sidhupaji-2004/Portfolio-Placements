import {useEffect, useState, useRef } from "react";
import './NumberCountAnimation.css';
const CountUp = ({start, end, duration}) => {
    const [count, setCount] = useState(0);
    
    useEffect(() => {
        const stepTime = (duration * 1000) / (end - start);
        const interval = setInterval(() => {
            setCount((prevCount) => {
                if(prevCount < end){
                    return prevCount + 1;
                }else{
                    clearInterval(interval);
                    return prevCount;
                }
            });
        }, stepTime);

        return () => clearInterval(interval);
    }, [start, end, duration]);

    return <h1>{count}</h1>
}
const NumberCountAnimation = ({start = 0, end, duration, c}) => {
    const countUpRef = useRef(null);
    const [visible, setVisible] = new useState(false);

    useEffect(() => {
        const options = {
            threshold: 0.5, 
        }

        const observer = new IntersectionObserver(([entry]) => {
            if(entry.isIntersecting){
                setVisible(true);
                observer.unobserve(entry.target);
            }
        }, options);

        if(countUpRef.current){
            observer.observe(countUpRef.current);
        }

        return () => {
            observer.unobserve(countUpRef.current);
        }
    }, []);

    return(
        <div ref={countUpRef} className={c}>
            {visible && <CountUp start={start} end={end} duration={duration}/>}
        </div>
    )
}

export default NumberCountAnimation;