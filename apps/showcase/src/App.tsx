import { HashRouter, Routes, Route } from "react-router-dom";
import { Gallery } from "./components/Gallery";
import { Preview } from "./components/Preview";
import { NotFound } from "./components/NotFound";

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Gallery />} />
        <Route path="/preview/:id" element={<Preview />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HashRouter>
  );
}
