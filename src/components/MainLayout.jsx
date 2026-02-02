import { Link, Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* Sidebar */}
      <aside style={{ width: "200px", background: "#f4f4f4", padding: "16px" }}>
        <h3>Menu</h3>
        <nav>
          <Link to="/">Dashboard</Link><br />
          <Link to="/profile/jkl">Profile</Link><br />
          <Link to="/about">About</Link><br />
          <Link to="/contact">Contact</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div style={{ flex: 1 }}>
        
        {/* Header */}
        <header style={{ padding: "12px", background: "#ddd" }}>
          <h2>My App</h2>
        </header>

        {/* Page Content */}
        <main style={{ padding: "16px" }}>
          <Outlet />
        </main>

      </div>
    </div>
  );
}
