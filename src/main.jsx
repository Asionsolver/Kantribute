import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import SignUp from "./components/sign-up.jsx";
import SelectArea from "./components/select-area.jsx";
import Otp from "./components/otp.jsx";
import SuccessPage from "./components/success-page.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "signup",
        element: <SignUp />,
      },
      {
        path: "select-area",
        element: <SelectArea />,
      },
      {
        path: "/otp",
        element: <Otp />,
      },
    ],
  },
  {
    path: "/success",
    element: <SuccessPage />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
