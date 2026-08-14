import { useState } from "react";

function TextInput() {
    const [name, setName] = useState("");
    return (
        <div>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <h3>สวัสดีคุณ: {name}</h3>
        </div>
    );
}

export default TextInput;