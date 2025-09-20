import React, { useState } from "react";
import type { OrderQuestion } from "../state/types";
import { useGame } from "../state/GameContext";
import { FaCheck, FaTimes } from "react-icons/fa"; // 👈 Importamos íconos

export default function ArrangeOrder({ q }: { q: OrderQuestion }) {
  const { submitAnswer, next, questions, current } = useGame();
  const [items, setItems] = useState([...q.items]);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [animating, setAnimating] = useState<string | null>(null);

  const correct = JSON.stringify(items) === JSON.stringify(q.correctOrder);

  function onDragStart(i: number) {
    setDragIdx(i);
  }
  function onDragOver(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
  }
  function onDrop(i: number) {
    if (dragIdx === null || dragIdx === i) return;
    const arr = [...items];
    const [moved] = arr.splice(dragIdx, 1);
    arr.splice(i, 0, moved);
    setItems(arr);
  }

  const onCheck = () => {
    setAnimating(correct ? "correct" : "incorrect");
    submitAnswer(q.id, correct, items);
    setChecked(true);
    setTimeout(() => setAnimating(null), 1000);
  };

  return (
    <div className="space-y-4">
      <p className="text-lg font-medium text-gray-800">{q.prompt}</p>
      <div className="space-y-3">
        {items.map((it, i) => (
          <div
            key={it + i}
            draggable={!checked}
            onDragStart={() => onDragStart(i)}
            onDragOver={onDragOver}
            onDrop={() => onDrop(i)}
            className={`border rounded-xl p-3 bg-white transition-all
              ${checked && q.correctOrder[i] === it ? "border-green-500 bg-green-50 shadow-md" : ""}
              ${checked && q.correctOrder[i] !== it ? "border-red-300 bg-red-50" : "border-gray-300"}
              ${!checked ? "cursor-move hover:shadow-md hover:border-blue-300" : ""}
              ${animating === "correct" && q.correctOrder[i] === it ? "animate-pulse" : ""}
              ${animating === "incorrect" && q.correctOrder[i] !== it ? "animate-shake" : ""}
            `}
            title={!checked ? "Arrastra para reordenar" : ""}
          >
            <div className="flex items-center">
              <div className="w-6 h-6 rounded-full bg-gray-100 border border-gray-300 flex items-center justify-center mr-3 text-xs text-gray-500">
                {i + 1}
              </div>
              <code className="text-gray-800 bg-gray-100 px-2 py-1 rounded">
                {it}
              </code>
              {checked && q.correctOrder[i] === it && (
                <FaCheck className="ml-auto text-green-500" />
              )}
              {checked && q.correctOrder[i] !== it && (
                <FaTimes className="ml-auto text-red-500" />
              )}
            </div>
          </div>
        ))}
      </div>

      {!checked ? (
        <button
          onClick={onCheck}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium shadow-md hover:shadow-lg 
                    transition-all hover:scale-105 active:scale-95"
        >
          <FaCheck className="ml-auto text-green-500"/> Comprobar orden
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
                <FaCheck className="inline mr-2 text-green-600" />
                ¡Perfecto! +{q.points || 1} punto
                {q.points !== 1 ? "s" : ""}
              </>
            ) : (
              <>
                <FaTimes className="inline mr-2 text-red-600" />
                El orden no es correcto.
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