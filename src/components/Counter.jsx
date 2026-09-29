import { useState } from "react";

function Counter() {
    const [count, useCount] = useState(0);
    return (
        <>
        <div className="counter">
            <p>#грррпонедельник {count}</p>
            <button onClick={() => useCount(count + 1)}>Клик</button>
        </div>
        </>
    );
};

export default Counter;