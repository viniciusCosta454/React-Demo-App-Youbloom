import React from "react";
import { Navigate, useRoutes } from "react-router-dom";
import { AuthProvider } from "../auth/AuthContext.jsx";
import ProtectedRoute from "../auth/ProtectedRoute.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import MainPage from "../pages/MainPage.jsx";
import DetailPage from "../pages/DetailPage.jsx";

export default function App() {
  const routes = useRoutes([
    { path: "/login", element: <LoginPage /> },
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <MainPage />
        </ProtectedRoute>
      ),
    },
    {
      path: "/detail/:id",
      element: (
        <ProtectedRoute>
          <DetailPage />
        </ProtectedRoute>
      ),
    },
    { path: "*", element: <Navigate to="/" replace /> },
  ]);

  return <AuthProvider>{routes}</AuthProvider>;
}
