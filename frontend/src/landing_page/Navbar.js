import React, { useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { toast } from "react-toastify";
import axios from "axios";
import "react-toastify/dist/ReactToastify.css";
import { AuthContext } from "./AuthContext.js";

function Navbar() {
  const navigate = useNavigate();
  const [cookies, setCookie, removeCookie] = useCookies(["token"]); 
  const { isAuth, setIsAuth } = useContext(AuthContext); 

  useEffect(() => {
    const checkAuth = async () => {
      if (!cookies.token) {
        setIsAuth(false);
        return;
      }
      try {
        const { data } = await axios.post(
          "http://localhost:3002/userVerification",
          {},
          { withCredentials: true }
        );
        setIsAuth(data.status);
      } catch {
        setIsAuth(false);
      }
    };
    checkAuth();
  }, [cookies.token, setIsAuth]);


  const handleLogout = () => {
    removeCookie("token", { path: "/" });
    setIsAuth(false);
    navigate("/login");
  };

  const handleKiteClick = () => {
    // if (isAuth) {
    //   window.open("http://localhost:3000");
    // } else {
    //   toast.error("Please login first", { position: "top-right" });
    //   navigate("/login");
    // }
  };

  return (
    <>
      <nav
        className="navbar navbar-expand-lg border-bottom"
        style={{ backgroundColor: "#FFFF" }}
      >
        <div className="container p-2">
          <Link className="navbar-brand" to={"/"}>
            <img src="Images/logo.svg" style={{ width: "25%" }} alt="Logo" />
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-lg-0">

              {!isAuth ? (
                <>
                  <li className="nav-item">
                    <Link className="nav-link active" to={"/signup"}>
                      Signup
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link active" to={"/login"}>
                      Login
                    </Link>
                  </li>
                </>
              ) : (
                <li className="nav-item">
                  <button className="btn btn-danger" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              )}


              <li className="nav-item">
                <Link className="nav-link active" to={"/about"}>
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to={"/product"}>
                  Product
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to={"/pricing"}>
                  Pricing
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to={"/support"}>
                  Support
                </Link>
              </li>

              <li className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="fa-solid fa-align-justify"></i>
                </Link>
                <ul
                  className="dropdown-menu dropdown-menu-end p-3"
                  style={{ width: "250px" }}
                >
                  <img
                    src="/Images/logo.png"
                    alt="Trading Platform"
                    className="img-fluid rounded"
                    style={{ width: "25%" }}
                  />
                  <li className="mb-2">
                    <button
                      className="btn btn-primary mt-2"
                        onClick={() => window.open("http://localhost:3000", "_blank")}
                    >
                      Kite
                    </button>
                    <p className="text-muted mb-2" style={{ fontSize: "13px" }}>
                      Trading Platform
                    </p>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
