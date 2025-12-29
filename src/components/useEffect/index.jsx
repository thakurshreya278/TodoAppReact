import { useEffect, useState } from "react"

export const FirstUseEffectReact = ()=>{
    const [count,setCount]= useState(0);
    useEffect(()=>{
        console.log(`Count : ${count}`);
    },[count])
    return <>
        <h1>Counter</h1>
        <p>Count :{count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>

    </>
}