import { Outlet } from "react-router-dom";
import Header from "../components/common/header/Header"
function MainLayout() {
    return (
        <>
            <Header />
            <div className="container-fluid mt-2 mb-2">
                <Outlet />
            </div>
        </>
    );
}

export default MainLayout;