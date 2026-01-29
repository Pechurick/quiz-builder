import { useForm, useFieldArray } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

import QuestionItem, { type FormValues } from "../components/QuestionItem";

export default function CreateQuiz() {
  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: "",
      description: "",
      questions: [{ title: "", type: "INPUT", options: [] }],
    },
  });

  const {
    fields: questions,
    append: addQuestion,
    remove: removeQuestion,
  } = useFieldArray({
    control,
    name: "questions",
  });

  const onSubmit = async (data: FormValues) => {
    if (data.questions.length === 0) {
      alert("Please add at least one question!");
      return;
    }
    try {
      await api.post("/quizzes", data);
      navigate("/");
    } catch (error) {
      alert("Error creating quiz");
      console.error(error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        Creating a new quiz
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-4">
          <div>
            <label className="block font-medium mb-1 text-gray-700">
              Quiz title
            </label>
            <input
              {...register("title", { required: "This field is required" })}
              className={`w-full border p-2 rounded focus:ring-2 outline-none ${errors.title ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-200"}`}
              placeholder="For example: React Basics"
            />
            {errors.title && (
              <span className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </span>
            )}
          </div>
          <div>
            <label className="block font-medium mb-1 text-gray-700">
              Description
            </label>
            <textarea
              {...register("description")}
              className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-200 outline-none border-gray-300"
              placeholder="Brief description..."
              rows={3}
            />
          </div>
        </div>

        <div className="space-y-4">
          {questions.map((field, qIndex) => (
            <QuestionItem
              key={field.id}
              qIndex={qIndex}
              control={control}
              register={register}
              remove={removeQuestion}
              watch={watch}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => addQuestion({ title: "", type: "INPUT", options: [] })}
          className="w-full py-4 border-2 border-dashed border-gray-300 text-gray-500 rounded-lg hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition font-medium"
        >
          + Add next question
        </button>

        <div className="flex justify-end pt-4 sticky bottom-0 bg-gray-50 pb-4 md:static">
          <button
            type="submit"
            className="bg-green-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Save Quiz
          </button>
        </div>
      </form>
    </div>
  );
}
