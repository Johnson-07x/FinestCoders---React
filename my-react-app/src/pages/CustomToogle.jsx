import useToggle from "../hooks/customToogle";

function TogglePage() {
    const [isVisible, toggleVisibility] = useToggle(false);

    return (
        <div style={{ padding: "20px" }}>
            <h1>Custom Toggle Hook</h1>
            
            <button onClick={toggleVisibility}>
                {isVisible ? "Hide Message" : "Show Message"}
            </button>

            {isVisible && (
                <p style={{ marginTop: "10px" }}>
                    Hello! This message is toggled by a custom hook.
                </p>
            )}
            
        </div>
    );
}

export default TogglePage;
