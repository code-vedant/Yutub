import axios from "axios";

/**
 * Shared axios instance.
 * Centralizes timeout + network/offline error handling so every service
 * gets consistent, user-friendly error messages instead of raw axios errors.
 * Existing service files are unaffected in behavior (same full URLs,
 * same error.response?.data shape) — this only adds resilience.
 */
const apiClient = axios.create({
  timeout: 20000, // avoid requests hanging forever on a dead connection
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      // Network failure, timeout, CORS, server down, offline, etc.
      const isTimeout = error.code === "ECONNABORTED";
      const offline = typeof navigator !== "undefined" && navigator.onLine === false;

      error.isNetworkError = true;
      error.friendlyMessage = offline
        ? "You appear to be offline. Check your connection and try again."
        : isTimeout
        ? "The request took too long. Please try again."
        : "Couldn't reach the server. Please try again in a moment.";
    } else {
      error.friendlyMessage =
        error.response?.data?.message || "Something went wrong. Please try again.";
    }
    return Promise.reject(error);
  }
);

export default apiClient;
