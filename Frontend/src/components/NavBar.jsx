import "../styles/navbar.css";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function NavBar() {
  const navigate = useNavigate();

  const [islogin, setIslogin] = useState(false);
  const [loginUser, setLoginUser] = useState({});
  const [isOpen, SetIsOpen] = useState(false);

  function gotoShwoBooks(name) {
    SetIsOpen(false);
    navigate(`/home/catagory/${name}`);
  }

  // const logout = () => {
  //   fetch("http://localhost:8080/User/logoutAccount", {
  //     method: "POST",
  //     credentials: "include",
  //   })
  //     .then((res) => {
  //       if (res.ok) {
  //         setIslogin(false);
  //         navigate("/home");
  //       }
  //     })
  //     .catch((error) => console.log("logout error => ", error));
  // };

  // useEffect(() => {
  //   fetch("http://localhost:8080/User/auth/me", {
  //     method: "GET",
  //     credentials: "include",
  //   })
  //     .then((response) => {
  //       if (!response.ok) {
  //         throw new Error("not authenticated");
  //       }

  //       return response.json();
  //     })
  //     .then((data) => {
  //       setIslogin(true);
  //       setLoginUser(data);
  //     })
  //     .catch(() => {
  //       setIslogin(false);
  //       setLoginUser({});
  //     });
  // }, []);

  return (
    <div className="navbar__Container">
      <nav className="navbar">
        <div className="navbar__content">
          <Link to="/home" className="navbar__logo">
            E-Book
          </Link>

          <div className="navbar__center">
            <Link to="/home" className="navbar__link">
              Home
            </Link>

            <div className="navbar__category">
              <button
                className={`navbar__link navbar__category-button ${
                  isOpen ? "active" : ""
                }`}
                onClick={() => SetIsOpen((prev) => !prev)}
              >
                Categories
                <span className={`category__arrow ${isOpen ? "rotate" : ""}`}>
                  ↓
                </span>
              </button>

              {isOpen && (
                <div className="dropdown">
                  <button
                    className="dropdown__list"
                    onClick={() => gotoShwoBooks("fiction")}
                  >
                    Fiction
                  </button>

                  <button
                    className="dropdown__list"
                    onClick={() => gotoShwoBooks("non_fiction")}
                  >
                    Non-Fiction
                  </button>

                  <button
                    className="dropdown__list"
                    onClick={() => gotoShwoBooks("animals")}
                  >
                    Animals
                  </button>

                  <button
                    className="dropdown__list"
                    onClick={() => gotoShwoBooks("education")}
                  >
                    Education
                  </button>
                </div>
              )}
            </div>

            <Link to="/home/about" className="navbar__link">
              About
            </Link>
          </div>

          {islogin ? (
            <div className="navbar__user">
              <span className="navbar__username">
                {loginUser?.firstName} {loginUser?.lastName}
              </span>

              <Link to="/home/favourite" className="navbar__favourite">
                Favourite
              </Link>

              <button className="navbar__logout" onClick={logout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="navbar__right">
              <button
                className="navbar__signup"
                onClick={() => navigate("/signup")}
              >
                Sign up
              </button>

              <button
                className="navbar__login"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}

export default NavBar;
