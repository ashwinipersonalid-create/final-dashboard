import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./components/Login";

import MyAccount from "./components/MyAccount";
import Dashboard from "./components/Dashboard";
import BookingSetup from "./components/BookingSetup";
import LatestUpdates from "./components/LatestUpdates";
import Testimonials from "./components/Testimonials";
import ContentSharingSetting from "./components/ContentSharingSetting";
import Logout from "./components/Logout";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const loginHandler = (state) => {
    console.log(state);
    setIsLoggedIn(state);
  };

  const logoutHandler = (state) => {
    console.log(state);
    localStorage.removeItem("authToken");
    setIsLoggedIn(state);
  };

  return (
    <>
      {!isLoggedIn && <Login loginState={loginHandler} />}
      {isLoggedIn && (
        <>
          <Navbar loginState={logoutHandler} />
          <Routes>
            <Route path="/" index element={<Dashboard />} />
            <Route path="/booking-setup" element={<BookingSetup />}></Route>

            <Route path="/latest-updates" element={<LatestUpdates />}></Route>
            <Route path="/my-account" element={<MyAccount />}></Route>
            <Route path="/testimonials" element={<Testimonials />}></Route>
            <Route
              path="/content-sharing-setting"
              element={<ContentSharingSetting />}
            ></Route>
             <Route path="/dashboard" element={<Dashboard />}></Route> 
          </Routes>
        </>
      )}
    </>
  );
};
export default App;
