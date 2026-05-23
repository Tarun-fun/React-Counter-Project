import { useState } from "react";
function Counter(){
    const [count, setCount] = useState(0);
    const handleChange = () => {
        setCount(count + 1);
    }
    return(
        <>
            <p>nice: {count}</p>
            <button onClick = {handleChange}>INCREASE</button>
            <button onClick = {() => setCount(count - 1)}>DECREASE</button>
        </>
    )
} 
export default Counter;