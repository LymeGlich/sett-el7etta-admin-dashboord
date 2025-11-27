import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import AdminLogin from "../pages/admin/login/page";
import AdminDashboard from "../pages/admin/dashboard/page";
import AdminProducts from "../pages/admin/products/page";
import AdminCategories from "../pages/admin/categories/page";
import AdminOrders from "../pages/admin/orders/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/admin/login",
    element: <AdminLogin />,
  },
  {
    path: "/admin/dashboard",
    element: <AdminDashboard />,
  },
  {
    path: "/admin/products",
    element: <AdminProducts />,
  },
  {
    path: "/admin/categories",
    element: <AdminCategories />,
  },
  {
    path: "/admin/orders",
    element: <AdminOrders />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
