import { ReactNode, createContext, useCallback, useContext, useMemo, useState } from "react";
import {
  AppEvent,
  Assessment,
  EventType,
  Subject,
  SubjectGrade,
  events as seedEvents,
  grades as seedGrades,
  subjects as seedSubjects,
} from "./mock";
import { daysBetween, startOfDay } from "./dates";

export type NewSubject = Omit<Subject, "id" | "absences">;
export type NewEvent = { subjectId: string; title: string; type: EventType; date: Date };

type Store = {
  subjects: Subject[];
  events: AppEvent[];
  grades: SubjectGrade[];
  addSubject: (input: NewSubject) => Subject;
  addEvent: (input: NewEvent) => void;
  addAssessment: (subjectId: string, assessment: Assessment) => void;
  addAbsences: (subjectId: string, delta: number) => void;
};

const DataContext = createContext<Store | null>(null);

let seq = 0;
const nextId = (prefix: string) => `${prefix}${Date.now().toString(36)}${(++seq).toString(36)}`;

export function DataProvider({ children }: { children: ReactNode }) {
  const [subjects, setSubjects] = useState<Subject[]>(seedSubjects);
  const [events, setEvents] = useState<AppEvent[]>(seedEvents);
  const [grades, setGrades] = useState<SubjectGrade[]>(seedGrades);

  const addSubject = useCallback((input: NewSubject) => {
    const subject: Subject = { ...input, id: nextId("s"), absences: 0 };
    setSubjects((list) => [...list, subject]);
    return subject;
  }, []);

  const addEvent = useCallback((input: NewEvent) => {
    const date = startOfDay(input.date);
    const event: AppEvent = {
      id: nextId("e"),
      subjectId: input.subjectId,
      title: input.title,
      type: input.type,
      days: daysBetween(new Date(), date),
      date,
    };
    setEvents((list) => [...list, event].sort((a, b) => a.date.getTime() - b.date.getTime()));
  }, []);

  const addAssessment = useCallback((subjectId: string, assessment: Assessment) => {
    setGrades((list) =>
      list.some((g) => g.subjectId === subjectId)
        ? list.map((g) => (g.subjectId === subjectId ? { ...g, assessments: [...g.assessments, assessment] } : g))
        : [...list, { subjectId, assessments: [assessment] }],
    );
  }, []);

  const addAbsences = useCallback((subjectId: string, delta: number) => {
    setSubjects((list) => list.map((s) => (s.id === subjectId ? { ...s, absences: Math.max(0, s.absences + delta) } : s)));
  }, []);

  const value = useMemo(
    () => ({ subjects, events, grades, addSubject, addEvent, addAssessment, addAbsences }),
    [subjects, events, grades, addSubject, addEvent, addAssessment, addAbsences],
  );
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData precisa estar dentro de <DataProvider>");
  return ctx;
}
