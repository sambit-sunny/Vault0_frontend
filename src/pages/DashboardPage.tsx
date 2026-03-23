import { NavLink } from "react-router-dom";
import "./pages.css";
import LogoutButton from "../components/LogoutButton";
import { useIsAdmin } from "../auth/useIsAdmin";
import { useAuth0 } from "@auth0/auth0-react"; // ✅ ADD

const DashboardPage = () => {
  const isAdmin = useIsAdmin();
  console.log("Is admin?", isAdmin);

  // // ✅ ADD (Phase 2.1)
  // const { getAccessTokenSilently } = useAuth0();

  // // ✅ ADD (Phase 2.1)
  // const logAccessToken = async () => {
  //   const token = await getAccessTokenSilently({
  //     authorizationParams: {
  //       audience: import.meta.env.VITE_AUTH0_AUDIENCE,
  //     },
  //   });

  //   console.log("ACCESS TOKEN:", token);
  // };

  const tiles = [
    {
      id: 1,
      title: "Usage Overview",
      description: "High-level metrics and KPIs.",
    },
    {
      id: 2,
      title: "Recent Activity",
      description: "Latest actions across your workspace.",
    },
    {
      id: 3,
      title: "Quick Actions",
      description: "Shortcuts to the most common flows.",
    },
    { id: 4, title: "System Health", description: "Status of core services." },
  ];

  return (
    <div className="page page-dashboard">
      <header className="top-bar">
        <div className="logo">
          <img
            src="https://res.cloudinary.com/daizndtcq/image/upload/v1773239326/ChatGPT_Image_Mar_11_2026_07_56_54_PM_lb0vji.png"
            alt="Vault0"
            className="logo-image"
          />
        </div>
        <nav className="top-nav">
          <nav className="top-nav">
            <NavLink to="/dashboard">Dashboard</NavLink>
            {isAdmin && <NavLink to="/admin">Admin</NavLink>}
          </nav>
          <LogoutButton />
        </nav>
      </header>

      <main className="dashboard-main">
        <section className="dashboard-header">
          <h1>Dashboard</h1>
          <p>A placeholder dashboard with a navigation menu and tiles.</p>

          {/* <button
            type="button"
            style={{ marginTop: "12px" }}
            onClick={logAccessToken}
          >
            Get Access Token (Debug)
          </button> */}
        </section>

        <section className="dashboard-tiles">
          {tiles.map((tile) => (
            <article key={tile.id} className="dashboard-tile">
              <h2>{tile.title}</h2>
              <p>{tile.description}</p>
              <button type="button">Configure</button>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;
