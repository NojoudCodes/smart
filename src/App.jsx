import "./App.css";
import { Route, Routes } from "react-router";
import Navbar from "./components/layout/Navbar";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Place from "./pages/PlaceDetails/Place";
import Dashboard from "./pages/Dashboard";
export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/place/:id" element={<Place />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  );
}
