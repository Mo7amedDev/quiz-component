import { Question } from "@/components/quiz/types";

export const sampleQuestions: Question[] = [
  {
    id: "1",
    question: "What is the capital city of Morocco?",
    options: ["Casablanca", "Marrakech", "Rabat", "Fes"],
    correctIndex: 2,
    explanation: "Rabat is the capital city of Morocco and serves as the country's administrative center.",
  },
  {
    id: "2",
    question: "Which programming paradigm does React primarily follow?",
    options: [
      "Object-Oriented Programming",
      "Functional Programming",
      "Procedural Programming",
      "Logic Programming",
    ],
    correctIndex: 1,
    explanation: "React emphasizes functional programming concepts like pure functions, immutability, and composability.",
  },
  {
    id: "3",
    question: "What is the time complexity of binary search?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    correctIndex: 1,
    explanation: "Binary search has O(log n) time complexity because it divides the search space in half with each iteration.",
  },
  {
    id: "4",
    question: "Which Moroccan dish is a slow-cooked stew named after the pot it's cooked in?",
    options: ["Couscous", "Tagine", "Harira", "Pastilla"],
    correctIndex: 1,
    explanation: "Tagine is both the name of the dish and the earthenware pot with a conical lid used to cook it.",
  },
  {
    id: "5",
    question: "In TypeScript, what does the 'readonly' modifier do?",
    options: [
      "Makes a variable constant",
      "Prevents modification of a property after initialization",
      "Makes a function pure",
      "Prevents type inference",
    ],
    correctIndex: 1,
    explanation: "The 'readonly' modifier ensures that a property can only be assigned during initialization and cannot be modified afterwards.",
  },
];
