import { useState } from "react";
function Counter(){
    const [count, setCount] = useState(0);
    
    return(
        <>
            <p>nice: {count}</p>
            <button onClick = {() => setCount(count + 1)}>increase</button>
            <button onClick = {() => setCount(count - 1)}>decrease</button>
        </>
    )
} 
export default Counter;
