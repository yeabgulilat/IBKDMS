import { createContext, useContext, useState } from "react";
import {
  buildUserWithPermissions,
  ROLE_PERMISSIONS,
} from "../data/permissions";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

// ─── Base mock users (always present) ────────────────────────────────────────
const BASE_USERS = [
  {
    id: 1,
    name: "System Administrator",
    username: "superadmin",
    email: "super@ibkdms.gov.et",
    password: "admin123",
    role: "superadmin",
    kebele: "03",
    phone: "0911000000",
    status: "active",
    createdAt: "2023-01-01",
  },
  {
    id: 2,
    name: "Abebe Kebede",
    username: "abebe.admin",
    email: "admin@ibkdms.gov.et",
    password: "admin123",
    role: "admin",
    kebele: "03",
    phone: "0911000001",
    status: "active",
    createdAt: "2023-01-01",
  },
  {
    id: 3,
    name: "Tigist Haile",
    username: "tigist.clerk",
    email: "clerk@ibkdms.gov.et",
    password: "clerk123",
    role: "clerk",
    kebele: "03",
    phone: "0911000002",
    status: "active",
    createdAt: "2023-01-05",
  },
  {
    id: 4,
    name: "Dawit Tesfaye",
    username: "dawit.resident",
    email: "resident@ibkdms.gov.et",
    password: "resident123",
    role: "resident",
    kebele: "03",
    phone: "0911000003",
    houseNo: "B-142",
    status: "active",
    createdAt: "2023-01-10",
  },
  {
    id: 5,
    name: "Mulugeta Seifu",
    username: "mulugeta.clerk",
    email: "clerk2@ibkdms.gov.et",
    password: "clerk123",
    role: "clerk",
    kebele: "03",
    phone: "0911000007",
    status: "active",
    createdAt: "2023-03-10",
  },
];

const loadExtra = () => {
  try {
    return JSON.parse(localStorage.getItem("ibkdms_extra_users") || "[]");
  } catch {
    return [];
  }
};

const saveExtra = (arr) =>
  localStorage.setItem("ibkdms_extra_users", JSON.stringify(arr));

export function AuthProvider({ children }) {
  // extra users (registered/created at runtime) stored in localStorage
  const [extraUsers, setExtraUsers] = useState(loadExtra);

  const getAllRaw = () => [...BASE_USERS, ...extraUsers];

  // userStore — all users with permissions attached (no passwords)
  const userStore = getAllRaw().map((u) => {
    const { password: _, ...safe } = u;
    return buildUserWithPermissions(safe);
  });

  const updateExtra = (arr) => {
    setExtraUsers(arr);
    saveExtra(arr);
  };

  // ── Session ────────────────────────────────────────────────────────────────
  const [user, setUser] = useState(() => {
    try {
      const s = JSON.parse(localStorage.getItem("ibkdms_user"));
      return s ? buildUserWithPermissions(s) : null;
    } catch {
      return null;
    }
  });

  const setSession = (rawUser) => {
    const { password: _, ...safe } = rawUser;
    const withPerms = buildUserWithPermissions(safe);
    setUser(withPerms);
    localStorage.setItem("ibkdms_user", JSON.stringify(withPerms));
    return withPerms;
  };

  // ── Auth actions ──────────────────────────────────────────────────────────
  const login = (identifier, password) => {
    const found = getAllRaw().find(
      (u) =>
        (u.email === identifier || u.username === identifier) &&
        u.password === password,
    );
    if (!found)
      return { success: false, message: "Invalid email/username or password." };
    if (found.status === "inactive")
      return {
        success: false,
        message: "Account deactivated. Contact administrator.",
      };
    const withPerms = setSession(found);
    return { success: true, user: withPerms };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("ibkdms_user");
  };

  const register = ({ fullName, email, password, phone, kebele, houseNo }) => {
    if (getAllRaw().find((u) => u.email === email))
      return { success: false, message: "Email already registered." };
    const newUser = {
      id: Date.now(),
      name: fullName,
      username: email.split("@")[0],
      email,
      password,
      role: "resident",
      kebele: kebele || "03",
      houseNo: houseNo || "",
      phone: phone || "",
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
    };
    updateExtra([...extraUsers, newUser]);
    return { success: true };
  };

  const createStaffUser = (data) => {
    if (
      getAllRaw().find(
        (u) => u.email === data.email || u.username === data.username,
      )
    )
      return { success: false, message: "Email or username already exists." };
    const newUser = {
      id: Date.now(),
      name: data.name,
      username: data.username || data.email.split("@")[0],
      email: data.email,
      password: data.password || "changeme123",
      role: data.role,
      kebele: data.kebele || "03",
      phone: data.phone || "",
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
    };
    updateExtra([...extraUsers, newUser]);
    return { success: true };
  };

  // alias so new pages that call addStaffUser still work
  const addStaffUser = createStaffUser;

  const changeUserRole = (userId, newRole) => {
    // Check base users first
    const isBase = BASE_USERS.find((u) => u.id === userId);
    if (isBase) {
      // We can't mutate BASE_USERS const, so put an override in extra
      const alreadyOverridden = extraUsers.find((u) => u.id === userId);
      if (alreadyOverridden) {
        updateExtra(
          extraUsers.map((u) =>
            u.id === userId ? { ...u, role: newRole } : u,
          ),
        );
      } else {
        const base = BASE_USERS.find((u) => u.id === userId);
        updateExtra([...extraUsers, { ...base, role: newRole }]);
      }
    } else {
      updateExtra(
        extraUsers.map((u) => (u.id === userId ? { ...u, role: newRole } : u)),
      );
    }
    // Refresh session if current user changed
    if (user?.id === userId) {
      const rawAll = [...BASE_USERS, ...extraUsers];
      const updated = rawAll.find((u) => u.id === userId);
      if (updated) setSession({ ...updated, role: newRole });
    }
  };

  const toggleUserStatus = (userId) => {
    const isBase = BASE_USERS.find((u) => u.id === userId);
    if (isBase) {
      const already = extraUsers.find((u) => u.id === userId);
      if (already) {
        updateExtra(
          extraUsers.map((u) =>
            u.id === userId
              ? { ...u, status: u.status === "active" ? "inactive" : "active" }
              : u,
          ),
        );
      } else {
        const base = BASE_USERS.find((u) => u.id === userId);
        updateExtra([
          ...extraUsers,
          { ...base, status: base.status === "active" ? "inactive" : "active" },
        ]);
      }
    } else {
      updateExtra(
        extraUsers.map((u) =>
          u.id === userId
            ? { ...u, status: u.status === "active" ? "inactive" : "active" }
            : u,
        ),
      );
    }
  };

  const deleteUser = (userId) => {
    updateExtra(extraUsers.filter((u) => u.id !== userId));
    // Note: BASE_USERS cannot be deleted (they're const) — this is intentional for safety
  };

  const setUserPermissions = (userId, permissions) => {
    const isExtra = extraUsers.find((u) => u.id === userId);
    if (isExtra) {
      updateExtra(
        extraUsers.map((u) =>
          u.id === userId ? { ...u, extraPermissions: permissions } : u,
        ),
      );
    } else {
      const base = BASE_USERS.find((u) => u.id === userId);
      if (base)
        updateExtra([
          ...extraUsers,
          { ...base, extraPermissions: permissions },
        ]);
    }
  };

  // ── RBAC helpers ──────────────────────────────────────────────────────────
  const hasRole = (role) => user?.role === role;
  const hasPermission = (permission) =>
    user?.permissions?.includes(permission) ?? false;
  const hasAnyPermission = (...perms) => perms.some((p) => hasPermission(p));

  const value = {
    user,
    userStore, // all users (no passwords, with permissions)
    userList: userStore, // alias for backward compat
    login,
    logout,
    register,
    createStaffUser,
    addStaffUser,
    changeUserRole,
    toggleUserStatus,
    deleteUser,
    setUserPermissions,
    hasRole,
    hasPermission,
    hasAnyPermission,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
