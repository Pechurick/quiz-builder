import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { type Quiz } from "../services/api";

export default function Dashboard() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchQuizzes = async () => {
    try {
      const response = await api.get<Quiz[]>("/quizzes");
      setQuizzes(response.data);
    } catch (error) {
      console.error("Loading error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    if (!confirm("Delete this quiz?")) return;

    try {
      await api.delete(`/quizzes/${id}`);

      setQuizzes(quizzes.filter((q) => q.id !== id));
    } catch {
      alert("Error while deleting");
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    // 1. Изменили p-6 на "p-4 md:p-6" (меньше отступ на телефоне)
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-gray-800">My Quizzes</h1>
        <Link
          to="/create"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-full sm:w-auto text-center"
        >
          + Create a Quiz
        </Link>
      </div>

      {quizzes.length === 0 ? (
        <p className="text-gray-500 text-center">
          There are no quizzes yet. Create your first one!
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {quizzes.map((quiz) => (
            <Link
              to={`/quiz/${quiz.id}`}
              key={quiz.id}
              className="block p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition relative group min-w-0"
            >
              <h2
                className="text-xl font-semibold mb-2 truncate"
                title={quiz.title}
              >
                {quiz.title}
              </h2>
              <p className="text-gray-600">
                Questions:{" "}
                <span className="font-bold">{quiz._count.questions}</span>
              </p>

              <button
                onClick={(e) => handleDelete(e, quiz.id)}
                className="absolute top-4 right-4 text-red-500 opacity-0 group-hover:opacity-100 transition hover:bg-red-50 p-1 rounded"
              >
                🗑
              </button>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
