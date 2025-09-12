export type QuestionBase = {
    id: string;
    type: "mc" | "fill" | "order";
    prompt: string;
    points?: number;
    explanation?: string;
    tip?: string;
    codeSnippet?: string;
  };
  
  export type MCQuestion = QuestionBase & {
    type: "mc";
    options: string[];
    correctIndex: number;
  };
  
  export type FillQuestion = QuestionBase & {
    type: "fill";
    answer: string; // se hace trim y case-insensitive
    placeholder?: string;
  };
  
  export type OrderQuestion = QuestionBase & {
    type: "order";
    items: string[];        // items a ordenar
    correctOrder: string[]; // orden correcto
  };
  
  export type AnyQuestion = MCQuestion | FillQuestion | OrderQuestion;
  
  export type GameState = {
    current: number;
    score: number;
    answers: Record<string, unknown>;
    finished: boolean;
    showTip?: boolean;        
    currentTip?: string;          
    currentSnippet?: string; 
  };
  
  export type GameContextValue = GameState & {
    questions: AnyQuestion[];
    reset: () => void;
    submitAnswer: (qId: string, isCorrect: boolean, payload?: unknown) => void;
    next: () => void;
    
  };
  