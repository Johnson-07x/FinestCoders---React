import { useReducer } from "react";
import { useEffect } from "react";
import { useState } from "react";

function reducer (state, action){
    switch (action.type) {
        case "increment":
            return state + 1;
        case "decrement":
            return state - 1;
        case "reset":
            return 0;
        default:
            return state;
    }
}

function Example () {
    //const [state, setState] = useState("")
    const [state, dispatch] = useReducer(reducer, 0);

    // Syntax -> useEffect(() => {}, [])
    useEffect(() => {console.log(state)}, [state])

    return (
        <>
            <h1>Example Page</h1>
            {/* <input value={state} onChange={(e) => {
                console.log("value: ", e.target.value);
                setState(e.target.value);
            }} /> */}
            <h4>Count: {state}</h4>
            <button onClick={() => dispatch({type: "increment"})}>Increment</button>
            <button onClick={() => dispatch({type: "decrement"})}>Decrement</button>
            <button onClick={() => dispatch({type: "reset"})}>Reset</button>
        </>
    )
}

export default Example;