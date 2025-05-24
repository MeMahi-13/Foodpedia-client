import { Outlet } from "react-router";
import Navbar from "../Components/Navbar";

const AuthLayout = () => {
  return (
    <div className="bg-green-50 dark:bg-base-200 min-h-screen">
      <Navbar></Navbar>
        <Outlet></Outlet>
    </div>
  );
};

export default AuthLayout;