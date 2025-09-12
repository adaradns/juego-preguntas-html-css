import React, { useState } from "react";
import type { MCQuestion } from "../state/types";
import { useGame } from "../state/GameContext";

export default function MultipleChoice({ q }: { q: MCQuestion }) {
  const { submitAnswer, next, questions, current } = useGame(); // Añadí current desde el contexto
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [animating, setAnimating] = useState<string | null>(null);
  const isCorrect = selected === q.correctIndex;

  const onCheck = () => {
    if (selected === null) return;
    
    // Animación de comprobación
    setAnimating(isCorrect ? 'correct' : 'incorrect');
    submitAnswer(q.id, isCorrect, selected);
    setChecked(true);
    
    // Resetear animación después de un tiempo
    setTimeout(() => setAnimating(null), 1000);
  };

  return (
    <div className="space-y-4">
      <p className="text-lg font-medium text-gray-800">{q.prompt}</p>
      <div className="grid gap-3">
        {q.options.map((opt, i) => (
          <button
            key={i}
            className={`text-left border rounded-xl p-4 transition-all duration-200
              ${selected === i ? "border-blue-500 ring-2 ring-blue-200 shadow-md" : "border-gray-300 hover:border-blue-300"}
              ${checked && i === q.correctIndex ? "bg-green-50 border-green-500 shadow-md" : ""}
              ${checked && selected === i && !isCorrect ? "bg-red-50 border-red-500" : ""}
              ${animating === 'correct' && i === q.correctIndex ? 'animate-pulse' : ''}
              ${animating === 'incorrect' && selected === i ? 'animate-shake' : ''}
            `}
            onClick={() => !checked && setSelected(i)}
            disabled={checked}
          >
            <div className="flex items-center">
              <div className={`w-6 h-6 rounded-full border flex items-center justify-center mr-3
                ${selected === i ? 'bg-blue-100 border-blue-500' : 'bg-gray-100 border-gray-400'}
                ${checked && i === q.correctIndex ? 'bg-green-100 border-green-500' : ''}
              `}>
                {selected === i && !checked && <div className="w-3 h-3 rounded-full bg-blue-500"></div>}
                {checked && i === q.correctIndex && <span className="text-green-500 text-sm">✓</span>}
                {checked && selected === i && !isCorrect && <span className="text-red-500 text-sm">✕</span>}
              </div>
              <code className="text-gray-800 bg-gray-100 px-1 rounded">{opt}</code>
            </div>
          </button>
        ))}
      </div>

      {!checked ? (
        <div className="flex gap-2">
          <button 
            onClick={onCheck} 
            className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium disabled:opacity-50 
                      shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95"
            disabled={selected === null}
          >
            ✅ Comprobar respuesta
          </button>
        </div>
      ) : (
        <div className={`space-y-3 p-4 rounded-xl border ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'} animate-fadeIn`}>
          <p className={`font-medium ${isCorrect ? "text-green-700" : "text-red-700"}`}>
            {isCorrect ? "✅ ¡Correcto! +" + (q.points || 1) + " punto" + (q.points !== 1 ? 's' : '') : "❌ Incorrecto."}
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
            {current < questions.length - 1 ? "Siguiente pregunta →" : "Ver resultados"} {/* Corregido aquí */}
          </button>
        </div>
      )}
    </div>
  );
}