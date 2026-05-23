"use client";

import { createContext, useContext, useReducer, useEffect, type ReactNode } from "react";
import type { OnboardingAnswers, Career } from "./types";

interface PathrState {
  answers: Partial<OnboardingAnswers>;
  savedCareers: Career[];
  passedIds: string[];
  feedPosition: number;
  hasCompletedOnboarding: boolean;
}

type PathrAction =
  | { type: "SET_ANSWER"; key: string; value: string | string[] }
  | { type: "SET_ALL_ANSWERS"; answers: Partial<OnboardingAnswers> }
  | { type: "COMPLETE_ONBOARDING" }
  | { type: "SAVE_CAREER"; career: Career }
  | { type: "REMOVE_CAREER"; id: string }
  | { type: "PASS_CAREER"; id: string }
  | { type: "ADVANCE_FEED" }
  | { type: "HYDRATE"; state: PathrState }
  | { type: "RESET" };

const initialState: PathrState = {
  answers: {},
  savedCareers: [],
  passedIds: [],
  feedPosition: 0,
  hasCompletedOnboarding: false,
};

function reducer(state: PathrState, action: PathrAction): PathrState {
  switch (action.type) {
    case "SET_ANSWER":
      return { ...state, answers: { ...state.answers, [action.key]: action.value } };
    case "SET_ALL_ANSWERS":
      return { ...state, answers: action.answers };
    case "COMPLETE_ONBOARDING":
      return { ...state, hasCompletedOnboarding: true };
    case "SAVE_CAREER":
      if (state.savedCareers.some((c) => c.id === action.career.id)) return state;
      return { ...state, savedCareers: [...state.savedCareers, action.career] };
    case "REMOVE_CAREER":
      return { ...state, savedCareers: state.savedCareers.filter((c) => c.id !== action.id) };
    case "PASS_CAREER":
      return { ...state, passedIds: [...state.passedIds, action.id] };
    case "ADVANCE_FEED":
      return { ...state, feedPosition: state.feedPosition + 1 };
    case "HYDRATE":
      return action.state;
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

const PathrContext = createContext<{
  state: PathrState;
  dispatch: React.Dispatch<PathrAction>;
}>({ state: initialState, dispatch: () => {} });

export function PathrProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pathr-state");
      if (saved) {
        dispatch({ type: "HYDRATE", state: JSON.parse(saved) });
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("pathr-state", JSON.stringify(state));
    } catch {}
  }, [state]);

  return (
    <PathrContext.Provider value={{ state, dispatch }}>
      {children}
    </PathrContext.Provider>
  );
}

export function usePathr() {
  return useContext(PathrContext);
}
