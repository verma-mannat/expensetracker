import { toast, type ToastOptions } from "react-hot-toast";

/**
 * Thin wrapper around react-hot-toast so every toast in the app shares the same
 * theme-aware styling (the <Toaster/> in App.jsx already carries the base style;
 * these helpers keep call sites consistent and terse).
 *
 * Usage: notify.success("Saved!"), notify.error("Something went wrong").
 */
const baseOptions: ToastOptions = {
  duration: 3000,
};

export const notify = {
  success: (message: string, options?: ToastOptions) =>
    toast.success(message, { ...baseOptions, ...options }),
  error: (message: string, options?: ToastOptions) =>
    toast.error(message, { ...baseOptions, ...options }),
  info: (message: string, options?: ToastOptions) =>
    toast(message, { ...baseOptions, ...options }),
  loading: (message: string, options?: ToastOptions) =>
    toast.loading(message, { ...baseOptions, ...options }),
  dismiss: (id?: string) => toast.dismiss(id),
};

export { toast };
