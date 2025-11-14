import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginComponent() {
  const [user, setuser] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const ChangeHandler = (e) => {
    const { name, value } = e.target;
    setuser((prev) => ({ ...prev, [name]: value }));
  };

  const SubmitHandler = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("Users")) || [];
    const Exist = users.find((item) => item.email === user.email);

    if (Exist) {
      if (Exist.password === user.password) {
        localStorage.setItem("Logged", JSON.stringify(Exist));
        navigate("/members");
      } else {
        setError("Wrong password");
      }
    } else {
      setError("User does not exist");
    }
  };

  return (
    <div className="form-card">
      <h2>Login</h2>

      <form onSubmit={SubmitHandler}>
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={user.email}
          onChange={ChangeHandler}
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={user.password}
          onChange={ChangeHandler}
        />

        <button>Login</button>
      </form>

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default LoginComponent;
