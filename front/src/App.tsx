import { BrowserRouter, Routes, Route } from "react-router-dom";
import Avatar  from './Avatar.tsx';
import Contador  from './Contador.tsx';
function App() {

  return (
    <>
       <BrowserRouter>
      <Routes>
        <Route path="/" element={<Avatar />} />
        <Route path="/contador" element={<Contador />} />
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
