import { createBrowserRouter } from "react-router";
import HomePage from "../Page/HomePage";
import AboutPage from "../Page/AboutPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomePage />
    },
    {
        path: "about",
        element: <AboutPage />
    }
])

export default router