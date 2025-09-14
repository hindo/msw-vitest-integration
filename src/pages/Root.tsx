import { Link, Outlet } from "react-router-dom";

export const Root = () => {
  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <h1>Rick and Morty</h1>
        <nav>
          <ul style={{ display: "flex", listStyleType: "none", gap: 20 }}>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/locations">Locations</Link>
            </li>
          </ul>
        </nav>
      </div>
      <Outlet />
    </>
  );
};
