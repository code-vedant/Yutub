export function getErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  if (typeof error === "string" && error.trim()) return error;
  const apiMessage = error?.response?.data?.message;
  if (typeof apiMessage === "string" && apiMessage.trim()) return apiMessage;
  if (typeof error?.message === "string" && error.message.trim()) {
    // Avoid exposing low-level Axios/network internals to the UI.
    if (error.code === "ERR_NETWORK") return "Unable to reach the server. Check your connection and try again.";
    if (error.code === "ECONNABORTED") return "The request timed out. Please try again.";
    return error.message;
  }
  return fallback;
}
