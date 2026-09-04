import { BrowserRouter, Routes, Route } from "react-router-dom";
import Avatar from "./Pages/avatar.tsx";
import Contador from "./Pages/Contador.tsx";
import RenderizadoCondicional from "./Pages/RenderizadoCondicional.tsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Avatar />} />
          <Route path="/contador" element={<Contador />} />
          <Route
            path="/renderizado-condicional"
            element={<RenderizadoCondicional />}
          />
          <Route
            path="/renderizadocondicional"
            element={<RenderizadoCondicional />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
