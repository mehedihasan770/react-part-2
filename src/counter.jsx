import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0);

    const hendleAdd = () => {
        const count1 = count + 1;
        setCount(count1)
    }

    const stylee = {
        border: "2px solid red"
    }
    return(
        <div style={stylee}>
            <h3>count: {count}</h3>
            <button onClick={hendleAdd}>add</button>
        </div>
    )
}