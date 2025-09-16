import { useState } from "react";
const Count2 = () => {
    const style = {
        marginLeft: '5px',
        marginTop: '5px'
    }
    const [count, setCount] = useState(0);
    const Count1 = () => {
        const useCount = count + 1;
        setCount(useCount)
    }
    const Count2 = () => {
        const useCount = count + 2;
        setCount(useCount)
    }
    const Count3 = () => {
        const useCount = count + 3;
        setCount(useCount)
    }
    const Count4 = () => {
        const useCount = count + 4;
        setCount(useCount)
    }
    const Count5 = () => {
        const useCount = count + 5;
        setCount(useCount)
    }
    const Count6 = () => {
        const useCount = count + 6;
        setCount(useCount)
    }
    const Count7 = () => {
        const useCount = count + 7;
        setCount(useCount)
    }
    const Count8 = () => {
        const useCount = count + 8;
        setCount(useCount)
    }
    const Count9 = () => {
        const useCount = count + 9;
        setCount(useCount)
    }
    const Count10 = () => {
        const useCount = count + 10;
        setCount(useCount)
    }
    const reset = () => {
        setCount(0)
    }
    return(
        <div>
            <h2>Score: {count}</h2>
            <button onClick={Count1}>Count 1+</button>
            <button style={style} onClick={Count2}>Count 2+</button>
            <button style={style} onClick={Count3}>Count 3+</button>
            <button style={style} onClick={Count4}>Count 4+</button>
            <button style={style} onClick={Count5}>Count 5+</button>
            <button style={style} onClick={Count6}>Count 6+</button>
            <button style={style} onClick={Count7}>Count 7+</button>
            <button style={style} onClick={Count8}>Count 8+</button>
            <button style={style} onClick={Count9}>Count 9+</button>
            <button style={style} onClick={Count10}>Count 10+</button>
            <button style={style} onClick={reset}>Count Resat+</button>
        </div>
    )
}
export default Count2;