import { createBrowserRouter } from "react-router";
import App from "../src/App";
import Login from "../src/auth/Login";
import Register from "../src/auth/Register";


//import HomePage from "./HomePage";
//import { getBooks } from "./loaders/booksloader";
//import { getBook } from "./loaders/bookloader";
//import ElementDetailPage from "./ElementDetailPage";
//import Basket from "./Basket";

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
           // {
               // path: "home",
               // element: <HomePage />,
               // loader: getBooks
           // },
          //  {
               // path: "home/:id",
               // element: <ElementDetailPage />,
                //loader: getBook
           // }, 
           // {
              //  path: "basket",
               // element: <Basket />,
           // }, 
             
        ]
    },

])

export default router