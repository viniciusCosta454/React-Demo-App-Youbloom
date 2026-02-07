import LoginPage from "../pages/LoginPage.jsx";
import MainPage from "../pages/MainPage.jsx";
import DetailPage from "../pages/DetailPage.jsx";

export const ROUTES = {
  login: "/login",
  main: "/",
  detail: "/detail/:id",
};

export const routeConfig = [
  { path: ROUTES.login, element: <LoginPage /> },
  { path: ROUTES.main, element: <MainPage /> },
  { path: ROUTES.detail, element: <DetailPage /> },
];
