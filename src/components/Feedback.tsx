import { FaCheck, FaTimes } from "react-icons/fa";

export default function Feedback({ isCorrect, q }: any) {
  return (
    <p
      className={`flex items-center gap-2 font-medium ${
        isCorrect ? "text-green-700" : "text-red-700"
      }`}
    >
      {isCorrect ? (
        <>
          <FaCheck className="text-green-700" />
          ¡Correcto! +{q.points || 1} punto{q.points !== 1 ? "s" : ""}
        </>
      ) : (
        <>
          <FaTimes className="text-red-700" />
          Incorrecto.
        </>
      )}
    </p>
  );
}
