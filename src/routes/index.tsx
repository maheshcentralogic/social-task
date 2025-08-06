import { Route, Routes } from "react-router-dom"
import Admin from "../pages/Admin";
import Layout from "../layout";
import UserProfile from "../pages/Profile";
import Posts from "../pages/Posts";

const AppRoutes = () => {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/admin" element={<Admin />} />
                <Route path="/admin/user/:id" element={<UserProfile />} />
                <Route path="/admin/user/:id/posts" element={<Posts />} />
            </Route>
        </Routes>
    )
}

export default AppRoutes;