import { Outlet } from "react-router";
import Navber from "../Navber/Navber";
import Footer from "../Footer/Footer";
import { ToastContainer } from "react-toastify";



const MainLayOut = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Navber is now a direct child of the main wrapper div */}
            <Navber></Navber>
            <main className="flex-1">
                <Outlet></Outlet>
            </main>
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default MainLayOut;