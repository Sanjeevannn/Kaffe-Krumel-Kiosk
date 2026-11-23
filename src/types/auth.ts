export interface StaffUser {
  id: string;
  username: string;
  displayName: string;
  role: "staff" | "manager" | "admin";
}

export interface AuthSession {
  user: StaffUser;
  token: string;
  expiresAt: string;
}
