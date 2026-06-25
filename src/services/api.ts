import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";

type JwtPayload = {
  id: number;
  username: string;
  iat: number;
  exp: number;
};

type RefreshResponse = {
  status: string;
  message: string;
  token: string;
};

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  headers: {
    Accept: "application/json",
  },
});

let refreshPromise: Promise<string | null> | null = null;

function decodeToken(token: string): JwtPayload | null {
  try {
    const payloadBase64 = token.split(".")[1];

    if (!payloadBase64) {
      return null;
    }

    const payloadJson = atob(payloadBase64.replace(/-/g, "+").replace(/_/g, "/"));

    return JSON.parse(payloadJson) as JwtPayload;
  } catch {
    return null;
  }
}

function isTokenExpiringSoon(token: string): boolean {
  const payload = decodeToken(token);

  if (!payload?.exp) {
    return true;
  }

  const currentTime = Math.floor(Date.now() / 1000);
  const refreshBeforeSeconds = 60;

  return payload.exp - currentTime <= refreshBeforeSeconds;
}

async function refreshToken(): Promise<string | null> {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = axios
    .post<RefreshResponse>(
      "http://127.0.0.1:8000/api/token/refresh",
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          Accept: "application/json",
        },
      }
    )
    .then((response) => {
      const newToken = response.data.token;

      localStorage.setItem("token", newToken);

      return newToken;
    })
    .catch(() => {
      localStorage.removeItem("token");
      window.location.href = "/login";
      return null;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}

api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    let token = localStorage.getItem("token");

    if (token && isTokenExpiringSoon(token)) {
      token = await refreshToken();
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;