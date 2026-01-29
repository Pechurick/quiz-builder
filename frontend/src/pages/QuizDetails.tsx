import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../services/api";

interface QuizDetail {
  id: number;
  title: string;
  description?: string;
  questions: {
    id: number;
    title: string;
    type: "BOOLEAN" | "INPUT" | "CHECKBOX";
    options: { id: number; text: string; isCorrect: boolean }[];
  }[];
}

export default function QuizDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<QuizDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const response = await api.get<QuizDetail>(`/quizzes/${id}`);
        setQuiz(response.data);
      } catch {
        alert("Quiz not found");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id, navigate]);

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (!quiz) return null;

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Кнопка "Назад" */}
      <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Back to list
      </Link>

      <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 mb-6">
        <h1 className="text-3xl font-bold mb-2 break-all">{quiz.title}</h1>
        {quiz.description && (
          <p className="text-gray-600">{quiz.description}</p>
        )}
      </div>

      <div className="space-y-6">
        {quiz.questions.map((q, index) => (
          <div
            key={q.id}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <h3 className="font-semibold text-lg mb-4">
              {index + 1}. {q.title}
            </h3>

            <div className="ml-4">
              {q.type === "INPUT" && (
                <input
                  disabled
                  className="w-full border p-2 rounded bg-gray-50 text-gray-400 cursor-not-allowed"
                  placeholder="Text response"
                />
              )}

              {q.type === "BOOLEAN" && (
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-gray-600">
                    <input type="radio" disabled /> True
                  </label>
                  <label className="flex items-center gap-2 text-gray-600">
                    <input type="radio" disabled /> False
                  </label>
                </div>
              )}

              {q.type === "CHECKBOX" && (
                <div className="space-y-2">
                  {q.options.map((opt) => (
                    <div
                      key={opt.id}
                      className={`flex items-center gap-2 p-2 rounded ${opt.isCorrect ? "bg-green-50 border border-green-200" : ""}`}
                    >
                      <input type="checkbox" disabled checked={opt.isCorrect} />
                      <span
                        className={
                          opt.isCorrect
                            ? "text-green-700 font-medium"
                            : "text-gray-700"
                        }
                      >
                        {opt.text} {opt.isCorrect && "(Correct)"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
