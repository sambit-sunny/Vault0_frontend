import axios from "axios";

const API_BASE = "http://localhost:4000/api";

export type AdminUser = {
  id: string;
  email: string;
  role: "user" | "admin";
};

export async function fetchUsers(token: string): Promise<AdminUser[]> {
  const res = await axios.get(`${API_BASE}/users`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  console.log("Admin API frontend endpoint", API_BASE+"/users");
  console.log("Admin API frontend token", token);
  return res.data.map((u: any) => ({
    id: u.user_id,
    email: u.email,
    role: Array.isArray(u.roles) && u.roles.includes("admin") ? "admin" : "user",
  }));
}

export async function createUser(email: string, token: string) {
  const response = await axios.post(
    `${API_BASE}/users`,
    { email },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data.user;
}

export async function makeUserAdmin(userId: string, token: string) {
  return axios.patch(
    `${API_BASE}/users/${encodeURIComponent(userId)}/role`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
}

export async function removeUserAdmin(userId: string, token: string) {
  return axios.patch(
    `${API_BASE}/users/${encodeURIComponent(userId)}/role/removeAdmin`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
}

export async function deleteUserById(userId: string, token: string) {
  return axios.delete(`${API_BASE}/users/${encodeURIComponent(userId)}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}