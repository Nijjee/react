import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);
    return (
        <>
        <div className="counter">
            <p>грррпонедельник {count}</p>
            <button onClick={() => setCount(count + 1)}>Клик</button>
        </div>
        </>
    );
};

export default Counter;