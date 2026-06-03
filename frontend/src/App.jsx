import { RouterProvider } from "react-router-dom";
import { AuthProvider } from "./auth/AuthProvider.jsx";
import { router } from "./routes/AppRoutes.jsx";

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} fallbackElement={<div>Loading...</div>} />
    </AuthProvider>
  );
}
