import { createBrowserRouter, Router } from "react-router";
import App from "../src/App";

import Login from "../src/auth/Login";
import Register from "../src/auth/Register";

import Catalog from "../src/catalog/Catalog";
import DetailItemCatalog from "../src/catalog/DetailItemCatalog";
import { getBook } from "../loaders/bookLoader";

import Basket from "../src/basket/Basket";
import Account from "../src/auth/Account";
import ChangePassword from "../src/auth/ChangePassword";
import Orders from "../src/order/Orders";
import Home from "../src/home/Home";

import AdminDashboardCard from "../src/admin/dashboard/AdminDashboard";
import AdminUsers from "../src/admin/user/AdminUsers";
import AdminBooks from "../src/admin/book/AdminBooks";
import AdminOrders from "../src/admin/order/AdminOrders";
import BalancePage from "../src/admin/BalancePage";
import Favorites from "../src/favorites/Favorites";


export const ROUTES = {
  APP: "/",
  HOME: "/home",
  CATALOG: "/catalog",
  BASKET: "/basket",
  LOGIN: "/login",
  REGISTER: "/register",
  ACCOUNT: "/account",
  CHANGE_PASSWORD: "/account/change-password",
  ORDERS: "/account/orders",
};

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [     
            {
                path: "admin",
                element: <AdminDashboardCard />,
            },
            {
                path: "home",
                element: <Home />,
            }, 
            {
                path: "register",
                element: <Register />,
            },  
            {
                path: "login",
                element: <Login />,
            }, 
            {
                path: "favor",
                element: <Favorites />,
            },
            {
                path: "catalog",
                element: <Catalog />,
            },
            {
                path: "catalog/:id",
                element: <DetailItemCatalog />,
                loader: getBook
            }, 
            {
                path: "basket",
                element: <Basket />,
            }, 
            {
                path: "account",
                element: <Account />,
                children:[
                    {
                    path: "change-password",
                    element: <ChangePassword />,
                    },  
                    {
                        path: "orders",
                        element: <Orders />,
                    }, 
                ]
            },
            {
            path: "admin",
            element: <AdminDashboardCard />,
            children: [
            {
                path: "users",
                element: <AdminUsers />,
            },
            {
                path: "books",
                element: <AdminBooks />,
            },
            {
                path: "orders",
                element: <AdminOrders />,
            },
            {
                path: "balance",
                element: <BalancePage />,
            },
            ],
        },
        ]
    },

])

export default router