import React , { useState }from "react";
import {  useNavigate } from "react-router-dom";
import axios from "axios";
import {  toast } from "react-toastify";

function Login() {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
  });
  const { email, password } = inputValue;
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };
  const handleError = (err) =>
    toast.error(err, {
      position: "top",
    });
  const handleSuccess = (msg) =>
    toast.success(msg, {
      position: "top",
    });

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const { data } = await axios.post(
      "http://localhost:3002/login",
      { email, password },
      { withCredentials: true }
    );

    if (data.success) {
      toast.success(data.message);
      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    console.error(error);
    toast.error("Server error");
  }
};

  return (
    <div className="container">
      <div className="row text-center mt-5 mb-5">
        <h1 className="fs-4 ">Invest in everything</h1>
        <p className="text-muted">
          Online platform to invest in stocks, derivatives, mutual funds, ETFs,
          bonds, and more.
        </p>
      </div>
      <div className="row mt-5 text-center mb-5">
        <div className="col-6">
          <img src="Images/steps-acop.svg" />
        </div>
        <div className="col-6">
          <h1 className="fs-3">Login</h1>
          <form className="d-flex flex-column gap-3"  onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              value={email}
              placeholder="Email Address"
              onChange={handleOnChange}
              className="form-control"
              required
            />
            <input
              type="password"
              name="password"
              value={password}
              placeholder="Enter your password"
            onChange={handleOnChange}
              className="form-control"
              required
            />
            <button
              type="submit"
              id="login"
              className="btn  text-white mt-3 mb-3"
              style={{ backgroundColor: "#387ed1" }}
            >
              Login
            </button>
          </form>
          <p>
            By proceeding, you agree to the Zerodha{" "}
            <a href="" style={{ textDecoration: "none" }}>
              terms & privacy policy
            </a>
          </p>
          <hr />
          <p>Looking to open NRI account?</p>
        </div>
      </div>

      <div className="row mt-5 p-5 m-5">
        <div className="col-6">
          <img src="Images/acop-benefits.svg" style={{ width: "90%" }} />
          <h1 className="fs-4 mt-4">
            Benefits of opening a Zerodha demat account
          </h1>
        </div>
        <div className="col-6">
          <h1 className="fs-3">Unbeatable pricing</h1>
          <p className="text-muted">
            Zero charges for equity & mutual fund investments. Flat ₹20 fees for
            intraday and F&O trades.
          </p>

          <h1 className="fs-3">Best investing experience</h1>
          <p className="text-muted">
            Simple and intuitive trading platform with an easy-to-understand
            user interface.
          </p>

          <h1 className="fs-3">No spam or gimmicks</h1>
          <p className="text-muted">
            Committed to transparency — no gimmicks, spam, "gamification", or
            intrusive push notifications.
          </p>

          <h1 className="fs-3">The Zerodha universe</h1>
          <p className="text-muted">
            More than just an app — gain free access to the entire ecosystem of
            our partner products.
          </p>
        </div>
      </div>

      <div className="row text-center">
        <h1 className="fs-4">Explore different account types</h1>

        <div className="container my-5">
          <div className="row g-4">
            
            <div className="col-md-4">
              <div className="account-card p-4 text-center">
                <h5>Individual Account</h5>
                <p>Invest in equity, mutual funds and derivatives</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="account-card p-4 text-center">
                <h5>HUF Account</h5>
                <p>Make tax-efficient investments for your family</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="account-card p-4 text-center">
                <h5>NRI Account</h5>
                <p>Invest in equity, mutual funds, debentures, and more</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="account-card p-4 text-center">
                <h5>Minor Account</h5>
                <p>
                  Teach your little ones about money & invest for their future
                  with them
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="account-card p-4 text-center">
                <h5>Corporate / LLP / Partnership</h5>
                <p>Manage your business surplus and investments easily</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Login;
