import React, { useState } from "react";
import {  useNavigate } from "react-router-dom";
import axios from "axios";
import {  toast } from "react-toastify";


function Signup() {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
    name: "",
  });
  const { email, password, name } = inputValue;
  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };
  const handleError = (err) =>
    toast.error(err, {
      position: "bottom-left",
    });
  const handleSuccess = (msg) =>
    toast.success(msg, {
      position: "bottom-right",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:3002/signup",
        {
          ...inputValue,
        },
        { withCredentials: true }
      );
      const { success, message } = data;
      if (success) {
        handleSuccess(message);
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      } else {
        handleError(message);
      }
    } catch (error) {
      console.log(error);
    }
    setInputValue({
      ...inputValue,
      email: "",
      password: "",
      name: "",
    });
  };
  return (
    <div className="container">
      <div className="row text-center mt-5 mb-5">
        <h1 className="fs-4 ">Open a free demat and trading account online</h1>
        <p className="text-muted">
          Start investing brokerage free and join a community of 1.6+ crore
          investors and traders
        </p>
      </div>
      <div className="row mt-5 text-center">
        <div className="col-6">
          <img src="Images/account_open.svg" />
        </div>
        <div className="col-6">
          <h1 className="fs-3">Signup</h1>
          <form className="d-flex flex-column gap-3" onSubmit={handleSubmit}>
            <input 
            type="text"
            name="name"
            value={name}
             placeholder="Enter your name"
              onChange={handleOnChange}
              className="form-control" 
              required/>
            <input
              type="email"
              name="email"
              value={email}
              placeholder="Email Address"
              className="form-control"
              onChange={handleOnChange}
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
              id="signup"
              className="btn  text-white mt-3 mb-3"
              style={{ backgroundColor: "#387ed1" }}
            >
              Signup for free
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

      <div className="row p-5 margin-auto">
        <div className=" mt-5 mb-5">
          <h1 className="fs-4 text-center">
            Investment options with Zerodha demat account
          </h1>
        </div>

        <div className="col-6 d-flex flex-column gap-4">
          <div className="d-flex align-items-start gap-3">
            <img src="Images/stocks-acop.svg" style={{ width: "30%" }} />
            <div>
              <h5>Stocks</h5>
              <p className="mb-0">Invest in all exchange-listed securities</p>
            </div>
          </div>

          <div className="d-flex align-items-start gap-3">
            <img src="Images/ipo-acop.svg" style={{ width: "30%" }} />
            <div>
              <h5>IPO</h5>
              <p className="mb-0">Apply to the latest IPOs instantly via UPI</p>
            </div>
          </div>
        </div>

        <div className="col-6 d-flex flex-column gap-4">
          <div className="d-flex align-items-start gap-3">
            <img src="Images/mf-acop.svg" style={{ width: "30%" }} />
            <div>
              <h5>Mutual funds</h5>
              <p className="mb-0">
                Invest in commission-free direct mutual funds
              </p>
            </div>
          </div>

          <div className="d-flex align-items-start gap-3">
            <img src="Images/fo-acop.svg" style={{ width: "30%" }} />
            <div>
              <h5>Futures & options</h5>
              <p className="mb-0">
                Hedge and mitigate market risk through simplified F&O trading
              </p>
            </div>
          </div>
        </div>
        <div className="text-center justify-content-center mt-3">
          <button
            className="btn text-white px-4 py-2 mt-3 mb-3 fs-6"
            style={{ backgroundColor: "#387ed1" }}
          >
            Explore Investments
          </button>
        </div>
      </div>

      <div className="container my-5">
        <h2 className="mb-4 text-center">FAQs</h2>

        <div className="accordion" id="faqAccordion">
          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq1"
              >
                What is a Zerodha account?
              </button>
            </h2>
            <div id="faq1" className="accordion-collapse collapse">
              <div className="accordion-body">
                A Zerodha account is a combined demat and trading account that
                allows investors to buy, sell, and hold securities digitally.
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq2"
              >
                What documents are required to open a demat account?
              </button>
            </h2>
            <div id="faq2" className="accordion-collapse collapse">
              <div className="accordion-body">
                The following documents are required to open a Zerodha account
                online:
                <br />
                PAN number
                <br />
                Aadhaar Card (Linked with a phone number forOTP verification)
                <br />
                Cancelled cheque or bank account statement (Tolink your bank
                account)
                <br />
                Income proof (Required only if you wishto trade in Futures &
                options)
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq3"
              >
                Is Zerodha account opening free?
              </button>
            </h2>
            <div id="faq3" className="accordion-collapse collapse">
              <div className="accordion-body">Yes, It is completely free.</div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq4"
              >
                Are there any maintenance charges for a demat account?
              </button>
            </h2>
            <div id="faq4" className="accordion-collapse collapse">
              <div className="accordion-body">
                The account maintenance charges is applicable based on the
                account type. For Basic Services Demat Account: Zero charges if
                the holding value is less than ₹4,00,000. For non-Basic Services
                Demat Account demat accounts: ₹300 per year + GST. To learn more
                about BSDA,{" "}
                <a href="" style={{ textDecoration: "none" }}>
                  Click here
                </a>
                .
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#faq5"
              >
                Can I open a demat account without a bank account?
              </button>
            </h2>
            <div id="faq5" className="accordion-collapse collapse">
              <div className="accordion-body">
                To open a demat account, you must have a bank account in your
                name.<br/> If UPI verification is completed successfully, no proof of
                bank is needed. However, if bank verification fails, you'll need
                to provide either a cancelled cheque or a bank statement to link
                your bank account to Zerodha.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container p-5 mb-5">
        <div className="row text-center">
          <h1 className="mt-5">Open a Zerodha account</h1>
          <p>
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
            F&O trades.
          </p>
          <button
            className="p-3 btn btn-primary fs-5 mb-5"
            style={{ width: "20%", margin: "0 auto" }}
            onClick={() => {
              document
                .getElementById("signup")
                .scrollIntoView({ behavior: "smooth" });
            }}
          >
            Sign up Now
          </button>
        </div>
      </div>
    </div>
  );
}
export default Signup;
