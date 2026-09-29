import { useState } from "react";

function Like() {
    const [count, setCount] = useState(0);

    return (
      <div className="next-steps">
        {count} <button onClick={() => setCount(count + 1)}>❤️</button>
      </div>
    );
}

export default Like