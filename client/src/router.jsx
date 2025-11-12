import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import PlansPage from "./pages/PlansPage";
import DashboardPage from "./pages/DashboardPage";
import AdminSubscriptionsPage from "./pages/AdminSubscriptionsPage";
import PrivateRoute from "./components/PrivateRoute";
import AdminRoute from "./components/AdminRoute";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/login",
                element: <LoginPage />,
            },
            {
                path: "/register",
                element: <RegisterPage />,
            },
            {
                path: "/plans",
                element: <PlansPage />,
            },
            {
                path: "",
                element: <PrivateRoute />,
                children: [
                    {
                        path: "/dashboard",
                        element: <DashboardPage />,
                    },
                ],
            },
            {
                path: "",
                element: <AdminRoute />,
                children: [
                    {
                        path: "/admin/subscriptions",
                        element: <AdminSubscriptionsPage />,
                    },
                ],
            },
        ],
    },
]);

export default router;
