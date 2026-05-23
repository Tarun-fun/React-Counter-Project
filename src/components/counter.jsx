import { useState } from "react";
function Counter(){
    const [count, setCount] = useState(0);
    const handleChange = () => {
        setCount(count + 1);
    }
    return(
        <>
            <p>nice: {count}</p>
            <button onClick = {handleChange}>increase</button>
            <button onClick = {() => setCount(count - 1)}>decrease</button>
        </>
    )
} 
export default Counter;