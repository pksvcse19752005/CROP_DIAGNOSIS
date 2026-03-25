import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Homepage from "./pages/homepage";
import Diagnosispage from "./pages/diagnosispage";
import Schemespage from "./pages/schemespage";
import Emergencypage from "./pages/emergencypage";
import Historypage from "./pages/historypage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/diagnosis" element={<Diagnosispage />} />
        <Route path="/schemes" element={<Schemespage />} />
        <Route path="/emergency" element={<Emergencypage />} />
        <Route path="/history" element={<Historypage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}