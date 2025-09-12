import React, { createContext, useContext, useMemo, useReducer } from "react";
import { load, save, clear } from "../utils/storage";
import { QUESTIONS } from "./questions";
import type { GameContextValue, GameState } from "./types";

type Action =
  | { type: "RESET" }
  | { type: "SUBMIT"; qId: string; isCorrect: boolean; payload?: unknown; points: number }
  | { type: "NEXT" };

const initial: GameState = {
  current: 0,
  score: 0,
  answers: {},
  finished: false,
  showTip: false,
  currentTip: "",
  currentSnippet: "",
};

const persisted: GameState = load<GameState>() ?? initial;

// Reducer
function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "RESET":
      clear();
      return { ...initial };

    case "SUBMIT": {
      const answers = { ...state.answers, [action.qId]: action.payload ?? true };
      const score = state.score + (action.isCorrect ? action.points : 0);
      const finished = state.current >= QUESTIONS.length - 1;

      const q = QUESTIONS.find((q) => q.id === action.qId);

      const nextState: GameState = {
        ...state,
        answers,
        score,
        finished,
        showTip: true,
        currentTip: q?.tip ?? "",
        currentSnippet: q?.codeSnippet ?? "",
      };

      save(nextState);
      return nextState;
    }

    case "NEXT": {
      const next = Math.min(state.current + 1, QUESTIONS.length - 1);
      const finished =
        next >= QUESTIONS.length - 1 &&
        state.answers[QUESTIONS.at(-1)!.id] !== undefined;

      const nextState: GameState = {
        ...state,
        current: next,
        finished,
        showTip: false,
        currentTip: "",
        currentSnippet: "",
      };

      save(nextState);
      return nextState;
    }

    default:
      return state;
  }
}

// Contexto
const Ctx = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, persisted);

  const value = useMemo<GameContextValue>(
    () => ({
      ...state,
      questions: QUESTIONS,
      reset: () => dispatch({ type: "RESET" }),
      submitAnswer: (qId, isCorrect, payload) => {
        const q = QUESTIONS.find((q) => q.id === qId);
        dispatch({
          type: "SUBMIT",
          qId,
          isCorrect,
          payload,
          points: q?.points ?? 0,
        });
      },
      next: () => dispatch({ type: "NEXT" }),
    }),
    [state]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useGame = () => {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useGame must be used within GameProvider");
  return ctx;
};
