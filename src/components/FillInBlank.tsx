import React, { useState } from "react";
import type { FillQuestion } from "../state/types";
import { useGame } from "../state/GameContext";
import { FaCheck, FaTimes } from "react-icons/fa"; // ✅ Agregamos íconos

function normalize(s: string) {
  return s.trim().toLowerCase();
}

export default function FillInBlank({ q }: { q: FillQuestion }) {
  const { submitAnswer, next, questions, current } = useGame();
  const [val, setVal] = useState("");
  const [checked, setChecked] = useState(false);
  const [animating, setAnimating] = useState<string | null>(null);

  const correct = normalize(val) === normalize(q.answer);

  const onCheck = () => {
    setAnimating(correct ? "correct" : "incorrect");
    submitAnswer(q.id, correct, val);
    setChecked(true);
    setTimeout(() => setAnimating(null), 1000);
  };

  return (
    <div className="space-y-4">
      <p className="text-lg font-medium text-gray-800">{q.prompt}</p>
      <div className="relative">
        <input
          className={`border rounded-xl px-4 py-3 w-full transition-all
            ${checked && correct ? "border-green-500 bg-green-50 shadow-md" : ""}
            ${checked && !correct ? "border-red-500 bg-red-50" : "border-gray-300"}
            ${animating === "correct" ? "animate-pulse" : ""}
            ${animating === "incorrect" ? "animate-shake" : ""}
            focus:ring-2 focus:ring-blue-300 focus:border-blue-500
          `}
          placeholder={q.placeholder ?? "Escribe tu respuesta..."}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          disabled={checked}
        />

        {checked && (
          <div className="absolute right-3 top-3">
            {correct ? (
              <FaCheck className="text-green-500 text-xl" />
            ) : (
              <FaTimes className="text-red-500 text-xl" />
            )}
          </div>
        )}
      </div>

      {!checked ? (
        <button
          onClick={onCheck}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium disabled:opacity-50 
                    shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95"
          disabled={!val.trim()}
        >
          <FaCheck className="text-green-500" /> Comprobar respuesta
        </button>
      ) : (
        <div
          className={`space-y-3 p-4 rounded-xl border ${
            correct
              ? "bg-green-50 border-green-200"
              : "bg-red-50 border-red-200"
          } animate-fadeIn`}
        >
          <p
            className={
              correct ? "text-green-700 font-medium" : "text-red-700 font-medium"
            }
          >
            {correct ? (
              <>
                <FaCheck className="inline text-green-600 mr-2" />
                ¡Correcto! +{q.points || 1} punto
                {q.points !== 1 ? "s" : ""}
              </>
            ) : (
              <>
                <FaTimes className="inline text-red-600 mr-2" />
                Incorrecto. La respuesta era: {q.answer}
              </>
            )}
          </p>

          {q.explanation && (
            <div className="text-sm text-gray-700 bg-white p-3 rounded-lg border">
              <span className="font-medium">Explicación: </span>
              {q.explanation}
            </div>
          )}

          <button
            onClick={next}
            className="px-5 py-2.5 rounded-lg bg-gray-800 text-white font-medium shadow-md hover:shadow-lg 
                      transition-all hover:scale-105 active:scale-95"
          >
            {current < questions.length - 1
              ? "Siguiente pregunta →"
              : "Ver resultados"}
          </button>
        </div>
      )}
    </div>
  );
}