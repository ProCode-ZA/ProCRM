import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import Home from "./Home";
import "./App.css";
import logo from "./assets/procode_za_logo.jpg";

function App() {
  return (
    <Router>
      <div className="app-shell">
        <header className="topbar">
          <div className="topbar-inner">
            <div className="brand">
              <img
                src={logo}
                alt="ProCode Logo"
                className="brand-logo"
              />
              <span className="brand-text">ProCode Portal</span>
            </div>

            <nav className="nav-links">
              <Link to="/register" className="nav-link">
                Register
              </Link>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/home" className="nav-link nav-link-primary">
                Home
              </Link>
            </nav>
          </div>
        </header>

        <main className="main-area">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route
              path="/register"
              element={
                <PageWrapper title="Create an account">
                  <Register />
                </PageWrapper>
              }
            />

            <Route
              path="/login"
              element={
                <PageWrapper title="Welcome back">
                  <Login />
                </PageWrapper>
              }
            />

            <Route
              path="/home"
              element={
                <PageWrapper noCard>
                  <Home />
                </PageWrapper>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function PageWrapper({ children, title, noCard }) {
  if (noCard) {
    return <div className="page-full">{children}</div>;
  }

  return (
    <div className="page">
      <section className="panel">
        {title && <h1 className="panel-title">{title}</h1>}
        {children}
      </section>
    </div>
  );
}

export default App;
