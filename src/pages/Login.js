import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // TEMP logic (we will connect backend later)
    if (form.email === "admin@mail.com") navigate("/admin");
    else if (form.email === "responder@mail.com") navigate("/responder");
    else navigate("/citizen");
  };

  return (
    <div className="container">
        <div className="title">Disaster Management System</div>
<div className="tagline">Early Alerts. Faster Rescue. Safer Communities.</div>

      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email" onChange={handleChange} /><br />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br />
        <button>Login</button>
      </form>

      <p>
        New user? <Link to="/signup">Register here</Link>
      </p>
      <p className="info">Stay informed. Stay safe.</p>

    </div>
  );
}

export default Login;
