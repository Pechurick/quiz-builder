import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import CreateQuiz from "./pages/CreateQuiz";
import QuizDetails from "./pages/QuizDetails";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-4xl mx-auto px-6 py-4">
            <span className="text-xl font-bold text-blue-600">QuizBuilder</span>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create" element={<CreateQuiz />} />
          <Route path="/quiz/:id" element={<QuizDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
