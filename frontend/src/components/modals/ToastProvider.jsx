import { Toaster } from "react-hot-toast";

const ToastProvider = () => {
  return (
    <Toaster
      position="bottom-left"
      reverseOrder={false}
      gutter={10}
      toastOptions={{
        duration: 3500,
        style: {
          background: "#1e1e1e",
          color: "#fff",
          fontSize: "14px",
          borderRadius: "12px",
          padding: "12px 16px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
        },
        success: {
          iconTheme: { primary: "#3498db", secondary: "#fff" },
        },
        error: {
          duration: 4500,
          iconTheme: { primary: "#e74c3c", secondary: "#fff" },
        },
      }}
    />
  );
};

export default ToastProvider;
