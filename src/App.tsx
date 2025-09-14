import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home/Home";
import { Locations } from "./pages/Locations/Locations";

import "./App.css";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Root />}>
      <Route path="/" element={<Home />} />
      <Route path="/locations" element={<Locations />} />
    </Route>
  </Routes>
);

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
