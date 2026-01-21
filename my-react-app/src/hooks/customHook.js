import { useState } from "react";

function useInput (initialState) {
    const [state, setState] = useState(initialState);

    const onChange = (event) => {
        setState(event.target.value);
    }

    return {
        state, onChange
    }
}

export default useInput;