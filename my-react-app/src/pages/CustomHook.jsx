import { useEffect } from "react";
import useInput from "../hooks/customHook";

function CustomHook () {
    const {state, onChange} = useInput("");

    useEffect(() => {console.log(state)}, [state])

    return (
        <>
            <h1>Custom Hooks Page</h1>
            <input value={state} onChange={(e) => onChange(e)} />
        </>
    )
}

export default CustomHook;