// src/utils/beautifulAlert.js
import Swal from "sweetalert2";

export function beautifulAlert({
  title = "Notice",
  text = "",
  icon = "info", // 'success' | 'error' | 'warning' | 'info' | 'question'
  confirmButtonText = "OK",
} = {}) {
  return Swal.fire({
    title,
    text,
    icon,
    confirmButtonText,
    confirmButtonColor: "#4F46E5", // indigo
    background: "#ffffff",
    color: "#111827",
    buttonsStyling: false,
    customClass: {
      popup: "rounded-3xl shadow-2xl",
      title: "text-xl font-bold",
      confirmButton:
        "px-6 py-2 rounded-full bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 focus:outline-none",
    },
  });
}

// Optional: confirm dialog (OK / Cancel)
export function beautifulConfirm({
  title = "Are you sure?",
  text = "",
  icon = "question",
  confirmButtonText = "Yes",
  cancelButtonText = "Cancel",
} = {}) {
  return Swal.fire({
    title,
    text,
    icon,
    showCancelButton: true,
    confirmButtonText,
    cancelButtonText,
    confirmButtonColor: "#4F46E5",
    cancelButtonColor: "#6B7280",
    background: "#ffffff",
    color: "#111827",
    buttonsStyling: false,
    customClass: {
      popup: "rounded-3xl shadow-2xl",
      title: "text-xl font-bold",
      confirmButton:
        "px-5 py-2 rounded-full bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 mr-2",
      cancelButton:
        "px-5 py-2 rounded-full bg-gray-200 text-gray-800 text-sm font-semibold hover:bg-gray-300",
    },
  });
}