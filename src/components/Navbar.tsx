// src/components/Navbar.tsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Navbar: React.FC = () => {
  const { user, signOut } = useAuth();

  return (
    <nav style={{ padding: 12, borderBottom: "1px solid #ddd" }}>
      <Link to="/">Home</Link> | <Link to="/tasks">Tasks</Link>{" "}
      <span style={{ float: "right" }}>
        {user ? (
          <>
            <span style={{ marginRight: 8 }}>Hi, {user.name}</span>
            <button onClick={signOut}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link> | <Link to="/signup">Sign up</Link>
          </>
        )}
      </span>
    </nav>
  );
};

export default Navbar;
