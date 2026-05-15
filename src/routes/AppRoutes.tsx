import { Outlet, Route, Routes } from "react-router-dom";
import AppNavbar from "../components/AppNavbar";
import ProtectedRoute from "../components/ProtectedRoute";
import LoginPage from "../pages/LoginPage";
import UserDetailPage from "../pages/UserDetailPage";
import UserEditPage from "../pages/UserEditPage";
import UserListPage from "../pages/UserListPage";
import RegisterPage from "../pages/RegisterPage";

const ProtectedLayout = () => {
  return (
    <>
      <AppNavbar />
      <Outlet />
    </>
  );
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<UserListPage />} />
          <Route path="/users" element={<UserListPage />} />
          <Route path="/users/:id" element={<UserDetailPage />} />
          <Route path="/users/:id/edit" element={<UserEditPage />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;