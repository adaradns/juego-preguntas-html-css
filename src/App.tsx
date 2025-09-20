import React, { useEffect, useState } from "react";
import { useGame } from "./state/GameContext";
import QuizCard from "./components/QuizCard";
import ProgressBar from "./components/ProgressBar";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { FaLightbulb, FaGraduationCap, FaGamepad, FaAward } from "react-icons/fa";

export default function App() {
  const { finished, score, questions, reset, showTip, currentTip, currentSnippet } = useGame();
  const { width, height } = useWindowSize();
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    if (finished) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [finished]);

  const totalPoints = questions.reduce((a, q) => a + (q.points ?? 0), 0);
  const percentage = Math.round((score / totalPoints) * 100);
  
  const getMotivationalMessage = () => {
    if (percentage >= 90) return "¡Excelente! Eres un maestro del HTML/CSS 🏆";
    if (percentage >= 70) return "¡Muy bien! Tu conocimiento es sólido 💪";
    if (percentage >= 50) return "¡Buen trabajo! Sigue practicando 👍";
    return "¡Sigue intentándolo! La práctica hace al maestro 🌟";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100">
      {showConfetti && <Confetti width={width} height={height} recycle={false} />}
      
      <header className="border-b bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-pink-600 rounded-md flex items-center justify-center mr-2">
              <span className="text-white font-bold text-lg">{">_"}</span>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-pink-600 to-violet-600 bg-clip-text text-transparent">
              A[prende] Jugando: HTML & CSS
            </h1>
          </div>
          <button 
            onClick={reset} 
            className="text-sm px-3 py-1 border rounded-md transition-all hover:bg-blue-50 hover:scale-105 active:scale-95 shadow-sm"
          >
            Reiniciar
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {!finished ? (
          <>
            <ProgressBar />
            <QuizCard />

            {showTip && (
              <section className="bg-white rounded-lg p-4 border shadow-sm animate-fadeIn">
                <div className="flex items-center mb-2">
                  <div className="w-5 h-5 bg-yellow-100 rounded-full flex items-center justify-center mr-2">
                    <FaLightbulb className="text-yellow-600 text-sm" />
                  </div>
                  <h2 className="font-medium text-blue-800">Consejo del experto</h2>
                </div>
                <p className="text-sm text-gray-700 mb-2">{currentTip}</p>
                {currentSnippet && (
                  <pre className="text-sm overflow-auto p-3 bg-gray-800 text-green-400 border rounded-md mt-2">
                    {currentSnippet}
                  </pre>
                )}
              </section>
            )}
          </>
        ) : (
          <section className="text-center bg-white border rounded-xl p-10 shadow-lg animate-bounceIn">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <FaGraduationCap className="text-4xl text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ¡Misión Completada! <FaAward className="inline-block text-yellow-500 ml-1" />
            </h2>
            <div className="my-4">
              <div className="text-lg font-semibold mb-1">Tu puntaje:</div>
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {score} <span className="text-gray-500 text-2xl">/ {totalPoints}</span>
              </div>
              <div className="w-full bg-gray-200 h-4 rounded-full mt-2">
                <div 
                  className="h-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000 ease-out" 
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <div className="text-sm text-gray-600 mt-1">{percentage}% de aciertos</div>
            </div>
            <p className="text-sm text-gray-700 mb-6 mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
              {getMotivationalMessage()}
            </p>
            <button 
              onClick={reset} 
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center gap-2 justify-center"
            >
              <FaGamepad className="text-lg" /> Volver a jugar
            </button>
          </section>
        )}
      </main>

      <footer className="text-center text-xs text-gray-500 py-6">
        Desarrollado con React + TypeScript + Tailwind • Adara Denis
      </footer>
    </div>
  );
}
