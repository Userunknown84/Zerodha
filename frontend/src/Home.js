import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Home = () => {
  const navigate = useNavigate();
  const [cookies, , removeCookie] = useCookies(["token"]);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const verifyCookie = async () => {
      if (!cookies.token) {
        navigate("/login");
        return;
      }

      try {
        const { data } = await axios.post(
          "http://localhost:3002/userVerification",
          {},
          { withCredentials: true }
        );

        if (data.status) {
          setUsername(data.user.name);

          toast.success(`Hello ${data.user.name}`, {
            position: "top-right",
            toastId: "welcome-toast",
          });
        } else {
          removeCookie("token", { path: "/" });
          navigate("/login");
        }
      } catch (error) {
        removeCookie("token", { path: "/" });
        navigate("/login");
      }
    };

    verifyCookie();
  }, [cookies.token, navigate, removeCookie]);

  return (
    <>
      <div className="home_page text-center mt-5">
        <h4>
          Welcome{" "}
          {username ? <span className="text-primary">{username}</span> : "Guest"}
        </h4>
      </div>
      <ToastContainer />
    </>
  );
};

export default Home;
