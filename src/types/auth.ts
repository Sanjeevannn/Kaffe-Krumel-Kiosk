export interface KioskDevice {
  deviceId: string;
  loginId: string;
  name: string;
  branchId: number;
  branch: string;
  status: string;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  kiosk: KioskDevice;
}
