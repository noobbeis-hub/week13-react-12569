import { useState } from "react";

function Toggle() {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div>
            <button onClick={() => setIsVisible(!isVisible)}>
                {isVisible ? "ซ่อนเนื้อหา" : "แสดงเนื้อหา"}
            </button>
            {isVisible && <p>ยินดีต้อนรับสู่บทเรียน React!</p>}
        </div>
    );
}

export default Toggle;