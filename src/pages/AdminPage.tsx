import { useEffect, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import "./pages.css";
import LogoutButton from "../components/LogoutButton";
import { useIsAdmin } from "../auth/useIsAdmin";
import {
  fetchUsers,
  createUser,
  makeUserAdmin,
  deleteUserById,
  type AdminUser,
  removeUserAdmin,
} from "../api/adminApi";

const AdminPage = () => {
  const { getAccessTokenSilently, user } = useAuth0();
  const isAdmin = useIsAdmin();

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [search, setSearch] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newEmail, setNewEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadUsers = async () => {
    try {
      setError("");

      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: "https://vault0.api",
        },
      });

      const data = await fetchUsers(token);
      console.log(data);
      setUsers(data);
    } catch (err) {
      console.error("Failed to load users:", err);
      setError("Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAdmin) return;
    loadUsers();
  }, [isAdmin]);

  if (!isAdmin) {
    return null;
  }

  const filteredUsers = useMemo(
    () =>
      users.filter(
        (u) =>
          u.email.toLowerCase().includes(search.toLowerCase()) ||
          u.role.toLowerCase().includes(search.toLowerCase()),
      ),
    [search, users],
  );

  const handleMakeAdmin = async (id: string) => {
    try {
      setError("");

      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: "https://vault0.api",
        },
      });

      await makeUserAdmin(id, token);
      await loadUsers();
    } catch (err) {
      console.error("Failed to make user admin:", err);
      setError("Failed to update user role.");
    }
  };

  const handleRemoveAdmin = async (id: string) => {
    try {
      setError("");

      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: "https://vault0.api",
        },
      });

      await removeUserAdmin(id, token);
      await loadUsers();
    } catch (err) {
      console.error("Failed to make user admin:", err);
      setError("Failed to update user role.");
    }
  };

  const handleDeleteUser = async (id: string) => {
    try {
      setError("");

      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: "https://vault0.api",
        },
      });

      await deleteUserById(id, token);
      await loadUsers();
    } catch (err) {
      console.error("Failed to delete user:", err);
      setError("Failed to delete user.");
    }
  };

  const openAddModal = () => {
    setNewEmail("");
    setIsAddOpen(true);
  };

  const closeAddModal = () => {
    setIsAddOpen(false);
  };

  const [isCreatingUser, setIsCreatingUser] = useState(false);

  const handleAddUser = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!newEmail.trim()) return;

    try {
      setError("");
      setIsCreatingUser(true);

      const token = await getAccessTokenSilently({
        authorizationParams: {
          audience: "https://vault0.api",
        },
      });

      const createdUser = await createUser(newEmail.trim(), token);
      setUsers((prev) => [
        {
          id: createdUser.user_id,
          email: createdUser.email,
          role: "user",
        },
        ...prev,
      ]);

      setNewEmail("");
      setIsAddOpen(false);

      // optional background refresh to sync with Auth0
      setTimeout(() => {
        void loadUsers();
      }, 1500);
    } catch (err) {
      console.error("Failed to create user:", err);
      setError("Failed to create user.");
    } finally {
      setIsCreatingUser(false);
    }
  };

  if (loading) {
    return <div className="page page-admin">Loading Admin Console...</div>;
  }

  return (
    <div className="page page-admin">
      <header className="top-bar admin-bar">
        <div className="logo">
          {/* <img src="/LandingPageLogo.png" alt="Vault0" className="logo-image" /> */}
          <h1 className="logo-text"> Admin Console</h1>
        </div>
        <nav className="top-nav">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/admin">Admin</NavLink>
          <LogoutButton />
        </nav>
      </header>

      <main className="admin-main">
        <section className="admin-header">
          <div>
            <h1>Users &amp; Roles</h1>
            <p>Admin-only controls for managing who can access what.</p>
          </div>
          <button type="button" className="primary" onClick={openAddModal}>
            Add user
          </button>
        </section>

        {error && <p>{error}</p>}

        <section className="admin-controls">
          <input
            type="search"
            placeholder="Search users by email or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </section>

        <section className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Email</th>
                <th>Connection Source</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((row) => (
                <tr key={row.id}>
                  <td>{row.email}</td>
                  <td>
                    {(() => {
                      if (row.id.includes("google")) {
                        return <div>Google</div>;
                      }
                      if (row.id.includes("github")) {
                        return <div>Github</div>;
                      }
                      return <div>Auth0</div>;
                    })()}
                  </td>
                  <td>
                    <span className={`role-badge role-${row.role}`}>
                      {row.role}
                    </span>
                  </td>
                  <td>
                    <div className="admin-actions">
                      {(() => {
                        const isSelf = user?.email === row.email;

                        const canMakeAdmin = row.role !== "admin";
                        const canRemoveAdmin = !isSelf && row.role === "admin";
                        const canDelete = !isSelf;

                        const hasActions =
                          canMakeAdmin || canRemoveAdmin || canDelete;

                        if (!hasActions) {
                          return <div>No Actions Available</div>;
                        }

                        return (
                          <>
                            {canMakeAdmin && (
                              <button onClick={() => handleMakeAdmin(row.id)}>
                                Make admin
                              </button>
                            )}

                            {canRemoveAdmin && (
                              <button onClick={() => handleRemoveAdmin(row.id)}>
                                Remove admin
                              </button>
                            )}

                            {canDelete && (
                              <button
                                className="danger"
                                onClick={() => handleDeleteUser(row.id)}
                              >
                                Delete
                              </button>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={3} className="empty-state">
                    No users match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>

      {isAddOpen && (
        <div className="modal-backdrop" onClick={closeAddModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Add user</h2>
            <form onSubmit={handleAddUser} className="modal-form">
              <label>
                Email
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="new.user@example.com"
                  required
                />
              </label>
              <div className="modal-actions">
                <button type="button" onClick={closeAddModal}>
                  Cancel
                </button>
                <button
                  type="submit"
                  className="primary"
                  disabled={isCreatingUser}
                >
                  {isCreatingUser ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
