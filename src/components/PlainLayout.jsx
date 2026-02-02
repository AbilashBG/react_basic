import { Outlet } from "react-router-dom";

export default function PlainLayout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
     <Outlet />
    </div>
  );
}
