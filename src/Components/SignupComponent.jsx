import { useState } from "react";

function SignupComponent() {
  const [newUser, setnewUser] = useState({
    name: "",
    email: "",
    password: "",
    confpassword: "",
    job: "",
  });

  const [error, setError] = useState("");

  const ChangeHandler = (e) => {
    const { name, value } = e.target;
    setnewUser((prev) => ({ ...prev, [name]: value }));
  };

  const SubmitHandler = (e) => {
    e.preventDefault();

    if (
      newUser.name &&
      newUser.email &&
      newUser.password &&
      newUser.confpassword &&
      newUser.job
    ) {
      if (newUser.password === newUser.confpassword) {
        let users = JSON.parse(localStorage.getItem("Users")) || [];

        if (!Array.isArray(users)) {
          users = [];
        }

        const Exist = users.some((item) => item.email === newUser.email);

        if (!Exist) {
          users.push(newUser);
          localStorage.setItem("Users", JSON.stringify(users));
          setError("User created successfully!");
        } else {
          setError("User already exists");
        }
      } else {
        setError("Passwords do not match");
      }
    } else {
      setError("Please fill all fields");
    }
  };

  return (
    <div className="form-card">
      <h2>Create Account</h2>

      <form onSubmit={SubmitHandler}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={newUser.name}
          onChange={ChangeHandler}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={newUser.email}
          onChange={ChangeHandler}
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={newUser.password}
          onChange={ChangeHandler}
        />

        <label>Confirm Password</label>
        <input
          type="password"
          name="confpassword"
          value={newUser.confpassword}
          onChange={ChangeHandler}
        />

        <label>Job Title</label>
        <input
          type="text"
          name="job"
          value={newUser.job}
          onChange={ChangeHandler}
        />

        <button>Sign Up</button>
      </form>

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default SignupComponent;
