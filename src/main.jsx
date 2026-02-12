import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import CreateTrip from "./create-trip/index.jsx";
import Header from "./components/custom/Header.jsx";
import { GoogleOAuthProvider } from "@react-oauth/google";
import ViewTrip from "./view-trip/[trip-id]";
import { BrowserRouter } from "react-router-dom";
import MyTrip from "./view-trip/components/myTrip.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/create-trip",
    element: <CreateTrip />,
  },
  {
    path: "/view-trip/:tripId",
    element: <ViewTrip />,
  },
  {
    path: "/my-trips",
    element: <MyTrip />,
  },
  {
    path: "*",
    element: <div className="p-10 text-center">404 Not Found</div>,
  }
]);

createRoot(document.getElementById("root")).render(
  <>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_AUTH_ID}>
      <BrowserRouter>
        <Header />
      </BrowserRouter>
      <RouterProvider router={router} />
    </GoogleOAuthProvider>
  </>,
);
