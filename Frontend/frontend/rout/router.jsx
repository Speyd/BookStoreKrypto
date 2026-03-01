import { createBrowserRouter } from "react-router";
import App from "../src/App";

import Login from "../src/auth/Login";
import Register from "../src/auth/Register";

import Catalog from "../src/catalog/Catalog";
import DetailItemCatalog from "../src/catalog/DetailItemCatalog";
import { getBooks } from "../loaders/booksloader";
import { getBook } from "../loaders/bookloader";


//import Basket from "./Basket";

export const ROUTES = {
  HOME: "/",
  CATALOG: "/catalog",
  BASKET: "/basket",
  LOGIN: "/login",
  REGISTER: "/register",
};

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "register",
                element: <Register />,
            },  
            {
                path: "login",
                element: <Login />,
            }, 
            {
                path: "catalog",
                element: <Catalog />,
                loader: getBooks
            },
            {
                path: "catalog/:id",
                element: <DetailItemCatalog />,
                loader: getBook
            }, 
           // {
              //  path: "basket",
               // element: <Basket />,
           // }, 
             
        ]
    },

])

export default router