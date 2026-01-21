import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import "./App.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Count from "./pages/newpage";
import FruitList from "./pages/array";
import Example from "./pages/Example";
import CustomHook from "./pages/CustomHook";
import TogglePage from "./pages/CustomToogle";
import { Provider } from "react-redux";
import Redux from "./redux/Redux";

// --- LOGIN COMPONENT ---
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");
  const [age, setAge] = useState("");
  const navigate = useNavigate();

  const handleDobChange = (e) => {
    const selectedDate = e.target.value;
    setDob(selectedDate);

    if (selectedDate) {
      const birthDate = new Date(selectedDate);
      const today = new Date("2026-01-09"); 
      let calculatedAge = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();

      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        calculatedAge--;
      }
      setAge(calculatedAge >= 0 ? calculatedAge : 0);
    } else {
      setAge("");
    }
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  // Logic: Only "king" is an invalid password based on your existing code
  if (password !== "king" && age > 18) {
    // Determine Role: If name is 'admin', set role to admin, else user
    const role = username.toLowerCase() === "admin" ? "admin" : "user";
    
    const userData = { username, age, role };
    localStorage.setItem("loggedInUser", JSON.stringify(userData));
    
    // Pass role through state to the home page
    navigate("/home", { state: userData });
  } else {
    alert("Access Denied: Password didn't match or Age must be over 18.");
  }
};


  return (
    <div className="background">
      <div className="shape"></div>
      <form onSubmit={handleSubmit}>
        <h3>Login / Sign Up</h3>
        <label htmlFor="username">Username</label>
        <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} required />

        <label htmlFor="dob">Date of Birth</label>
        <input type="date" id="dob" value={dob} onChange={handleDobChange} required />

        <label htmlFor="age">Age</label>
        <input type="number" id="age" value={age} disabled style={{ backgroundColor: "rgba(255, 255, 255, 0.03)", cursor: "not-allowed" }} />

        <label htmlFor="password">Password</label>
        <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <button type="submit">Log In</button>
      </form>
      <div className="shape"></div>
    </div>
  );
}

// --- HOME COMPONENT ---
function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Destructure the role from state
  const { username, age, role } = location.state || { 
    username: "Guest", 
    age: "Unknown", 
    role: "user" 
  };

  return (
    <div className="background">
      <div className="shape"></div>
      <div className="success-container" style={{ textAlign: 'center', color: 'white', zIndex: 2, position: 'relative', top: '50%', background: 'rgba(255,255,255,0.13)', padding: '50px', borderRadius: '10px', backdropFilter: 'blur(10px)' }}>
        
        <h3>Welcome, {username}!</h3>
        <p>Verified Age: {age} | Role: <span style={{color: '#08ff08'}}>{role.toUpperCase()}</span></p>

        {/* --- ADMIN ONLY SECTION --- */}
        {role === "admin" && (
          <div style={{ border: '1px solid gold', margin: '20px', padding: '10px' }}>
            <h4>Admin Dashboard</h4>
            <p>You can see this because you are an admin.</p>
            <button onClick={() => navigate("/count")}>Manage Counts</button>
          </div>
        )}

        {/* --- USER/GENERAL SECTION --- */}
        <div style={{ marginTop: '20px' }}>
          <h4>General Features</h4>
          <button onClick={() => navigate("/fruit")}>View Fruit List</button>
        </div>

        <button onClick={() => navigate("/")} style={{ marginTop: '30px', background: '#ff4b2b' }}>Logout</button>
      </div>
      <div className="shape"></div>
    </div>
  );
}


// --- MAIN APP COMPONENT ---
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/count" element={<Count/>} />
        <Route path="/fruit" element={<FruitList/>} />
        <Route path="/example" element={<Example/>} />
        <Route path="/customhook" element={<CustomHook/>} />
        <Route path="/tooglepage" element={<TogglePage/>} />
        <Route path="/redux" element={<Redux/>} />
      </Routes>
    </Router>
  );
}
