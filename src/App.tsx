import { useState } from "react";
import Header from "./components/Header.tsx";
import Sidebar from "./components/Sidebar.tsx";
import Footer from "./components/Footer.tsx";
import Home from "./pages/Home.tsx";
import About from "./pages/About.tsx";
import Help from "./pages/Help.tsx";

export default function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    switch (page) {
      case "about":
        return <About />;
      case "help":
        return <Help />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="app-container">
      <Header />
      <div className="main-layout">
        <Sidebar />
        {/* <Sidebar onNavigate={setPage} /> */}
        <main className="content">{renderPage()}</main>
      </div>
      <Footer />
    </div>
  );
}
