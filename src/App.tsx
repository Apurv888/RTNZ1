import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    document.title = 'RTNZ | #1 Driving School in South Auckland';
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800 selection:bg-orange-200 selection:text-orange-900 overflow-x-hidden">
        <Navbar />
        <main className="flex-grow pt-[88px] md:pt-[104px]">
          <Home />
        </main>
        <Footer />
      </div>
    </Router>
  );
}
