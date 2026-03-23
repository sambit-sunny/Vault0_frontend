import { Navigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import "./pages.css";

const LandingPage = () => {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

  // Auth0 still initializing
  if (isLoading) {
    return <p>Loading...</p>;
  }

  // Already logged in → go to dashboard
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="page page-landing">
      <header className="top-bar">
        <div className="logo">
          <img
            src="https://res.cloudinary.com/daizndtcq/image/upload/v1773239326/ChatGPT_Image_Mar_11_2026_07_56_54_PM_lb0vji.png"
            alt="Vault0"
            className="logo-image"
          />
        </div>
      </header>

      <main className="landing-main">
        <section className="landing-panel landing-panel-left">
          <h1>Welcome</h1>
          <h2>Take control of your finances in one place.</h2>
          <p>
            Track spending, manage accounts, and make smarter financial
            decisions with a platform designed for security and simplicity.
          </p>
        </section>

        <section className="landing-panel landing-panel-right">
          <div className="login-card">
            <h2>Login to Vault0</h2>
            <p className="login-subtitle">Secure login powered by Auth0.</p>

            <button
              type="button"
              onClick={() =>
                loginWithRedirect({
                  appState: { returnTo: "/dashboard" },
                })
              }
            >
              Login
            </button>

            <button
              type="button"
              onClick={() =>
                loginWithRedirect({
                  authorizationParams: { screen_hint: "signup" },
                  appState: { returnTo: "/dashboard" },
                })
              }
            >
              Signup
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;
