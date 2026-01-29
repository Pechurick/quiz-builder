import {
  useFieldArray,
  type Control,
  type UseFormRegister,
  type UseFormWatch,
  type UseFieldArrayRemove,
} from "react-hook-form";

export type FormValues = {
  title: string;
  description: string;
  questions: {
    title: string;
    type: "BOOLEAN" | "INPUT" | "CHECKBOX";
    options: { text: string; isCorrect: boolean }[];
  }[];
};

interface QuestionItemProps {
  qIndex: number;
  control: Control<FormValues>;
  register: UseFormRegister<FormValues>;
  watch: UseFormWatch<FormValues>;
  remove: UseFieldArrayRemove;
}

export default function QuestionItem({
  qIndex,
  control,
  register,
  watch,
  remove,
}: QuestionItemProps) {
  const type = watch(`questions.${qIndex}.type`);

  const {
    fields: options,
    append: addOption,
    remove: removeOption,
  } = useFieldArray({
    control,
    name: `questions.${qIndex}.options`,
  });

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 relative">
      <button
        type="button"
        onClick={() => remove(qIndex)}
        className="absolute top-4 right-4 text-red-400 hover:text-red-600 transition"
      >
        Delete
      </button>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
        <div className="md:col-span-3">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Question #{qIndex + 1}
          </label>
          <input
            {...register(`questions.${qIndex}.title`, { required: true })}
            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Enter your question text"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Response type
          </label>
          <select
            {...register(`questions.${qIndex}.type`)}
            className="w-full border p-2 rounded bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="INPUT">Text response</option>
            <option value="BOOLEAN">True/False</option>
            <option value="CHECKBOX">Multiple choice</option>
          </select>
        </div>
      </div>

      {type === "CHECKBOX" && (
        <div className="pl-4 border-l-2 border-blue-100 space-y-2">
          <p className="text-sm text-gray-500 mb-2">Answer options:</p>
          {options.map((opt, oIndex) => (
            <div key={opt.id} className="flex items-center gap-2">
              <input
                type="checkbox"
                {...register(`questions.${qIndex}.options.${oIndex}.isCorrect`)}
                className="w-5 h-5 text-blue-600"
              />
              <input
                {...register(`questions.${qIndex}.options.${oIndex}.text`, {
                  required: true,
                })}
                className="flex-1 border p-1 rounded text-sm"
                placeholder={`Option ${oIndex + 1}`}
              />
              <button
                type="button"
                onClick={() => removeOption(oIndex)}
                className="text-red-400 hover:text-red-600"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => addOption({ text: "", isCorrect: false })}
            className="text-sm text-blue-600 hover:underline font-medium"
          >
            + Add option
          </button>
        </div>
      )}

      {type === "BOOLEAN" && (
        <div className="p-3 bg-blue-50 text-blue-800 rounded text-sm">
          💡 The user will choose between "True" and "False".
        </div>
      )}

      {type === "INPUT" && (
        <div className="p-3 bg-gray-50 text-gray-600 rounded text-sm">
          ✍️ The user will enter the answer manually.
        </div>
      )}
    </div>
  );
}
