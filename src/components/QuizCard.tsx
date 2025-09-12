import { useGame } from "../state/GameContext";
import type { AnyQuestion } from "../state/types";
import MultipleChoice from "./MultipleChoice";
import FillInBlank from "./FillInBlank";
import ArrangeOrder from "./ArrangeOrder";

export default function QuizCard() {
  const { questions, current } = useGame();
  const q: AnyQuestion = questions[current];

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-100 animate-fadeIn">
      <div className="flex items-center mb-4">
        <div className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
          Pregunta {current + 1} de {questions.length}
        </div>
        <div className="ml-auto bg-gray-100 text-gray-800 text-xs font-semibold px-2.5 py-0.5 rounded">
          {q.points || 1} punto{q.points !== 1 ? 's' : ''}
        </div>
      </div>
      
      {q.type === "mc" && <MultipleChoice q={q} />}
      {q.type === "fill" && <FillInBlank q={q} />}
      {q.type === "order" && <ArrangeOrder q={q} />}
    </div>
  );
}