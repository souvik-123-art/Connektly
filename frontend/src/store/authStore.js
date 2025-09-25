import { create } from "zustand";
import { axiosInstance } from "../lib/axios";

export const useAuthStore = create((set, get) => ({
  isLoading: false,
  isCheckingAuth: true,
  uploading: false,
  logged: false,
  user: null,
  error: false,
  message: null,
  registerValues: {
    name: "",
    email: "",
    password: "",
  },
  loginValues: {
    email: "",
    password: "",
  },
  setRegisterValues: (name, value) =>
    set((state) => ({
      registerValues: {
        ...state.registerValues,
        [name]: value,
      },
    })),
  setLoginValues: (name, value) =>
    set((state) => ({
      loginValues: {
        ...state.loginValues,
        [name]: value,
      },
    })),
  registerUser: async () => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.post(
        "/auth/register",
        get().registerValues
      );
      if (!res?.data?.error) {
        set({
          error: false,
          message: res.data.message,
          isLoading: false,
          logged: true,
          registerValues: {
            name: "",
            email: "",
            password: "",
          },
        });
        get().checkAuth();
        return { error: false, message: res.data.message };
      } else {
        set({
          error: true,
          message: res.data.message,
          isLoading: false,
        });
        return { error: true, message: res.data.message };
      }
    } catch (error) {
      set({
        error: true,
        message: error.response?.data?.message || error.message,
        isLoading: false,
      });
      return {
        error: true,
        message: error.response?.data?.message || error.message,
      };
    }
  },
  loginUser: async () => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.post("/auth/login", get().loginValues);
      if (!res?.data?.error) {
        set({
          error: false,
          message: res.data.message,
          isLoading: false,
          logged: true,
          loginValues: {
            email: "",
            password: "",
          },
        });
        get().checkAuth();
        return { error: false, message: res.data.message };
      } else {
        set({
          error: true,
          message: res.data.message,
          isLoading: false,
        });
        return { error: true, message: res.data.message };
      }
    } catch (error) {
      set({
        error: true,
        message: error.response?.data?.message || error.message,
        isLoading: false,
      });
      return {
        error: true,
        message: error.response?.data?.message || error.message,
      };
    }
  },
  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/checkAuth");
      if (!res.data.error) {
        set({
          logged: true,
          user: res.data.user,
          isCheckingAuth: false,
        });
      } else {
        set({
          logged: false,
          user: null,
          isCheckingAuth: false,
          message: res.data.message,
        });
      }
    } catch (error) {
      set({
        logged: false,
        error: true,
        message: error.response?.data?.message || error.message,
        isCheckingAuth: false,
      });
      return {
        error: true,
        message: error.response?.data?.message || error.message,
      };
    }
  },
  logout: async () => {
    try {
      const res = await axiosInstance.get("/auth/logout");
      if (!res.data.error) {
        set({
          user: null,
          logged: false,
          message: res.data.message,
        });
      } else {
        set({
          logged: true,
          message: "cannot logout",
        });
      }
    } catch (error) {
      set({
        logged: true,
        error: true,
        message: error.response?.data?.message || error.message,
      });
      return {
        error: true,
        message: error.response?.data?.message || error.message,
      };
    }
  },
  uploadAvatar: async (avatar) => {
    set({ uploading: true, message: null, error: null });
    try {
      const res = await axiosInstance.post("/auth/avatar/upload", avatar);
      if (!res.error) {
        set({
          uploading: false,
          message: "avatar uploaded",
          error: false,
        });
        get().checkAuth();
      } else {
        set({
          uploading: false,
          message: "avatar upload failed",
          error: true,
        });
      }
    } catch (error) {
      set({
        message: error.response?.data?.message || error.message,
        error: true,
      });
      return {
        error: true,
        message: error.response?.data?.message || error.message,
      };
    }
  },
}));
