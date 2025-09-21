import { Navigate, Outlet, useLocation } from "react-router";
import Pattern from "./components/pattern";

function App() {
  const location = useLocation();

  // Redirect to signup if at root path
  if (location.pathname === "/") {
    return <Navigate to="/select-area" />;
  }
  return (
    <div className="flex flex-col md:flex-row h-screen w-full">
      {/* Left Panel */}
      <div className="w-1/2 bg-primary md:m-4 md:rounded-2xl relative ">
        <Pattern />
      </div>

      {/* Right Panel */}
      <div className="hidden md:w-1/2  md:flex items-center justify-center">
        <Outlet />
      </div>
    </div>
  );
}

export default App;
