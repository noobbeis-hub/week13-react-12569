import { useState } from "react";

function CounterHook() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `คุณกดไปแล้ว ${count} ครั้ง`;
    }, [count]);

    return (
        <div>
            <button onClick={() => setCount(count + 1)}>
                กด: {count}
            </button>
        </div>
    );
}

export default CounterHook;