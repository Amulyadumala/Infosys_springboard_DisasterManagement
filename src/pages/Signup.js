import { useState } from "react";

function Signup() {
  const [form, setForm] = useState({
    role: "CITIZEN", email: "", password: "", confirmPassword: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    alert("Registered successfully (frontend only)");
  };

  return (
    <div className="container">
        <div className="title">Disaster Management System</div>
<div className="tagline">Join the network that saves lives.</div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <select name="role" onChange={handleChange}>
          <option value="ADMIN">Admin</option>
          <option value="RESPONDER">Responder</option>
          <option value="CITIZEN">Citizen</option>
        </select><br />

        <input name="email" placeholder="Email" onChange={handleChange} /><br />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" onChange={handleChange} /><br />

        <button>Sign Up</button>
      </form>
      <p className="info">Choose your role to help or get help.</p>
    </div>
  );
}

export default Signup;
