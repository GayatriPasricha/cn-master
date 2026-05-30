import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';

// Pages
import Home from '@/pages/Home';
import Practice from '@/pages/Practice';
import TopicSelection from '@/pages/TopicSelection';
import MockTest from '@/pages/MockTest';
import Results from '@/pages/Results';
import Dashboard from '@/pages/Dashboard';
import WrongQuestions from '@/pages/WrongQuestions';
import SearchPage from '@/pages/SearchPage';
import BookmarkedPage from '@/pages/BookmarkedPage';
import RapidFire from '@/pages/RapidFire';
import OSIExplorer from '@/pages/OSIExplorer';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-950">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/practice/:topic" element={<Practice />} />
            <Route path="/topics" element={<TopicSelection />} />
            <Route path="/mock-test" element={<MockTest />} />
            <Route path="/results" element={<Results />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/wrong-questions" element={<WrongQuestions />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/bookmarked" element={<BookmarkedPage />} />
            <Route path="/rapid-fire" element={<RapidFire />} />
            <Route path="/osi" element={<OSIExplorer />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
