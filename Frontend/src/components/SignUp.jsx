import NavBar from "./NavBar";
import "../styles/signup.css";
import { Link } from "react-router-dom";
import { useRef } from "react";

export default function SingUp() {
  const firstnameRef = useRef();
  const lastnameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();

  function handleSubmit(e) {
    e.preventDefault();

    const formdata = {
      firstName: firstnameRef.current.value,
      lastName: lastnameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
    };

    try {
      const response = fetch("http://localhost:8080/User/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formdata),
      });

      response.then((res) => console.log(res));
    } catch (error) {
      console.log("error", error);
    }
  }

  return (
    <div className="signupPage">
      <NavBar />

      <div className="signupform">
        <div className="signupform__header">
          <h2>Create Your Account</h2>
          <p>Join our E-Book Library and start exploring.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="signupform__row">
            <div className="signupform__field">
              <label htmlFor="firstName">First name</label>

              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="Enter first name"
                ref={firstnameRef}
                required
              />
            </div>

            <div className="signupform__field">
              <label htmlFor="lastName">Last name</label>

              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Enter last name"
                ref={lastnameRef}
                required
              />
            </div>
          </div>

          <div className="signupform__field">
            <label htmlFor="email">Email</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              ref={emailRef}
              required
            />
          </div>

          <div className="signupform__field">
            <label htmlFor="password">Password</label>

            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              ref={passwordRef}
              required
            />
          </div>

          <button className="signupform__button" type="submit">
            Sign Up
          </button>

          <div className="signupform__login">
            <p>Already have an account?</p>

            <Link to="/login" className="link">
              Login here
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
