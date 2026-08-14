import { useState, useEffect } from "react";


function DigigtalClock() {
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div>
            <h2>เวลาปัจจุบัน{time}</h2>
            <p>{time.toLocaleTimeString()}</p>
        </div>
    );


}

export default DigigtalClock;