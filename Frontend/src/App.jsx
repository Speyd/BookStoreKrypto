import './App.css'
import { Outlet } from "react-router";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import Navbar from '../rout/Navbar';

export default function App() {

    return (
      <div>
        <Navbar />

        <div style={{ paddingTop: "80px" }}>
          <Outlet />
        </div>

        <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      </div> 
  );
}