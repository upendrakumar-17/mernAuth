import React, { useEffect, useState } from "react";
import Navbar from "../components/navbar";

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get the user from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user) return <p>Loading...</p>; // optional: while user loads

  return (
    <div>
        <Navbar/>
      <h1>Hiii, {user.name}!</h1>
      <p>Your email is: {user.email}</p>
    </div>
  );
};

export default Dashboard;
