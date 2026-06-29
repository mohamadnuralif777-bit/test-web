import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AITutor from "@/components/AITutor";
import Home from "@/pages/Home";
import MateriList from "@/pages/MateriList";
import MateriDetail from "@/pages/MateriDetail";
import Bookmarks from "@/pages/Bookmarks";
import Admin from "@/pages/Admin";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ScrollToTop />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/materi" element={<MateriList />} />
            <Route path="/materi/:id" element={<MateriDetail />} />
            <Route path="/bookmark" element={<Bookmarks />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
        <Footer />
        <AITutor />
      </BrowserRouter>
    </div>
  );
}

export default App;
