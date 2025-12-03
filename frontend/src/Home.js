import React from "react";
import { auth } from "./firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Home() {
  const user = auth.currentUser;
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="home-grid">
      <section className="home-card">
        <h2 className="home-card-title">Welcome</h2>
        <p className="home-card-subtitle">
          This is your ProCode homepage. You’re authenticated via Firebase.
        </p>
        {user && (
          <p className="home-email">
            Signed in as <strong>{user.email}</strong>
          </p>
        )}
        <button className="home-logout-btn" onClick={handleLogout}>
          Log out
        </button>
      </section>

      <section className="home-card">
        <h2 className="home-card-title">Next steps</h2>
        <p className="home-card-subtitle">
          Here’s what you could plug into this layout:
        </p>
        <div className="home-pill-row">
          <span className="home-pill">User profile</span>
          <span className="home-pill">Project list</span>
          <span className="home-pill">Activity feed</span>
          <span className="home-pill">Admin panel</span>
          <span className="home-pill">API data</span>
        </div>
      </section>
    </div>
  );
}

export default Home;