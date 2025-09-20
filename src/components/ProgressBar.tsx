import { useGame } from "../state/GameContext";
import { FaFire } from "react-icons/fa"; // 👈 importamos el ícono

export default function ProgressBar() {
  const { current, questions, score } = useGame();
  const pct = Math.round(((current + 1) / questions.length) * 100);
  
  const getLevel = () => {
    if (pct < 25) return "Principiante";
    if (pct < 50) return "Aprendiz";
    if (pct < 75) return "Avanzado";
    return "Experto";
  };

  return (
    <div className="mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between text-sm mb-2">
        <span className="font-medium text-gray-700">Progreso: {getLevel()}</span>
        <span className="font-semibold text-blue-700">Puntaje: {score}</span>
      </div>
      <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
        <div 
          className="h-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 transition-all duration-500 ease-out" 
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>{current + 1} / {questions.length}</span>
        <span>{pct}% completado</span>
      </div>
      
      {score > 0 && (
        <div className="mt-2 text-xs text-green-600 font-medium flex items-center">
          <FaFire className="mr-1 text-orange-500" /> 
          {score} puntos por respuestas correctas consecutivas
        </div>
      )}
    </div>
  );
}
