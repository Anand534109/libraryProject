import NavBar from "./NavBar";
import "../styles/login.css";
import { Link, useNavigate } from "react-router-dom";
import { useRef } from "react";

export default function Login() {
  const emailRef = useRef();
  const passwordRef = useRef();

  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    const loginData = {
      email: emailRef.current.value,
      password: passwordRef.current.value,
    };

    const response = fetch("http://localhost:8080/User/login", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
    });

    response
      .then((res) => {
        if (res.ok) {
          navigate("/home", { replace: true });
        }
      })
      .catch((error) => console.log("error => ", error));
  }

  return (
    <div className="loginPage">
      <NavBar />

      <div className="loginform">
        <div className="loginform__header">
          <h2>Welcome Back</h2>
          <p>Login to continue exploring our E-Book Library.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="loginform__field">
            <label htmlFor="email">Email</label>

            <input
              type="email"
              ref={emailRef}
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="loginform__field">
            <label htmlFor="password">Password</label>

            <input
              type="password"
              ref={passwordRef}
              id="password"
              name="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button className="loginform__button" type="submit">
            Login
          </button>

          <div className="loginform__signup">
            <p>Don't have an account?</p>

            <Link to="/signup" className="link">
              Sign Up here
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
