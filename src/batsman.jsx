import { useState } from "react"

export default function Batsman () {
    const [runs, setRusns] = useState(0)
    const updateRun1 = () => {
        const updateRu = runs + 1;
        setRusns(updateRu)
    }
    const updateRun4 = () => {
        const updateRu = runs + 4;
        setRusns(updateRu)
    }
    const updateRun6 = () => {
        const updateRu = runs + 6;
        setRusns(updateRu)
    }
    return(
        <div>
            <h3>player: bangladesh</h3>
            {
                runs >= 50 && <h3>tomar run 50+</h3>
            }
            <p>scror: {runs}</p>
            <button onClick={updateRun1}>1</button>
            <button onClick={updateRun4}>4</button>
            <button onClick={updateRun6}>6</button>
        </div>
    )
}