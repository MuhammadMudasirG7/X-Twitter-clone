import React, { useMemo, useState } from 'react'


const Home = () => {
    const [ count, setcount ] = useState(0);
    const number = useMemo(() => {
        return Array.from({ length: count + 1 }, (_, i) => i);
    }, [count]);
    const evenum = useMemo(() => {
        console.log("filetering data...");
        return number.filter(num => num % 2 === 0);
    }, [number]);
    return (
        <div className="App">
            <h1>Counter:{count}</h1>
            <button onClick={() => setcount(count + 1)} >INcrease</button>
            <h1>Even Numbers : {evenum.join(", ")}</h1>
        </div>
    )
}

export default Home