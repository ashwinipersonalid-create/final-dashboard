import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


const Login = (props) => {
  const [mode, setMode] = useState("otp");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    setIsLoggedIn(!!token);
  }, []);



  const sendOtpToMobile = (phoneOrEmail) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("OTP sent to:", phoneOrEmail);
        resolve("123456");
      }, 1500);
    });
  };

  const handleGetOtp = async () => {
    if (!input) return;
    setLoading(true);
    setOtpSent(false);

    try {
      await sendOtpToMobile(input);
      setOtpSent(true);
      localStorage.setItem("authToken", "otpLoggedInToken");
      alert(`Logged in with OTP as ${input}`);
      setIsLoggedIn(true);
      navigate("/navbar");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordLogin = () => {
    if (!username || !password) return;
    console.log("Logging in with credentials:", username, password);

    localStorage.setItem("authToken", "passwordLoggedInToken");
    alert(`Logged in as ${username}`);
    setIsLoggedIn(true);
    props.loginState(true);
  };

    const handleForgotPassword = () => {
    navigate("/forgot-password");
   
  };


  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-full max-w-sm p-6 bg-white rounded shadow text-center">
        <h2 className="text-2xl font-light mb-6">Login to your account</h2>

        {mode === "otp" ? (
          <>
            <input
              type="text"
              placeholder="Enter mobile number or email id"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full border-b border-gray-300 focus:outline-none focus:border-gray-500 py-2 mb-4 placeholder-gray-400"
            />

            <button
              onClick={handleGetOtp}
              disabled={!input || loading}
              className={`w-full py-2 font-medium rounded transition duration-300 ${
                input && !loading
                  ? "bg-orange-500 text-white hover:bg-orange-600 cursor-pointer"
                  : "bg-gray-300 text-gray-600 cursor-not-allowed"
              }`}
            >
              {loading ? "Sending OTP..." : "Get OTP"}
            </button>

            {otpSent && (
              <p className="text-green-600 mt-2 text-sm">OTP sent to {input}</p>
            )}

            <div className="my-4 text-gray-500 font-semibold">-- or --</div>

            <button
              onClick={() => setMode("password")}
              className="w-full py-2 border border-orange-400 text-orange-500 font-medium rounded hover:bg-orange-500 hover:text-white transition duration-300"
            >
              Login via username & password
            </button>
          </>
        ) : (
          <>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border-b border-gray-300 focus:outline-none focus:border-gray-500 py-2 mb-4 placeholder-gray-400"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-gray-300 focus:outline-none focus:border-gray-500 py-2 mb-4 placeholder-gray-400"
            />

           
            <button
              onClick={handlePasswordLogin}
              className="w-full py-2 bg-orange-500 text-white font-medium rounded hover:bg-orange-600 transition duration-300"
            >
              Login
            </button>

            <button
              onClick={handleForgotPassword}
              className="w-full mt-2 py-2 border border-red-500 text-red-500 font-medium rounded hover:bg-red-500 hover:text-white transition duration-300"
            >
              Forgot Password?
            </button>

           
            <div className="my-4 text-gray-500 font-semibold">-- or --</div>

            <button
              onClick={() => setMode("otp")}
              className="w-full py-2 border border-orange-400 text-orange-500 font-medium rounded hover:bg-orange-500 hover:text-white transition duration-300"
            >
              Login via OTP
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;