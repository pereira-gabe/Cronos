// FIXME(prototype): mock data for demonstration purposes

export type Weekday = "seg" | "ter" | "qua" | "qui" | "sex" | "sab";

export type ScheduleSlot = {
  day: Weekday;
  time: string;
};

export type Subject = {
  id: string;
  code: string;
  name: string;
  professor: string;
  schedule: ScheduleSlot[];
  credits: number;
  absences: number;
  customLimit?: number;
  target: number;
};

export type EventType = "Prova" | "Trabalho" | "Seminário";
export type AppEvent = { id: string; subjectId: string; title: string; type: EventType; days: number; date: Date };

export type Assessment = {
  label: string;
  weight: number;
  score?: number;
};

export type SubjectGrade = { subjectId: string; assessments: Assessment[] };

export type GraduationGroup = { label: string; done: number; total: number };

export type RemainingSubject = {
  code: string;
  name: string;
  credits: number;
  term: number;
  requirement?: string;
};

export type NotificationPref = { id: string; label: string; description: string; enabled: boolean };

export const course = {
  done: 142,
  total: 240,
  groups: [
    { label: "Obrigatórias", done: 98, total: 156 },
    { label: "Optativas", done: 32, total: 64 },
    { label: "Eletivas", done: 12, total: 20 },
  ] as GraduationGroup[],
};

export const subjects: Subject[] = [
  { id: "calc2", code: "MAT0112", name: "Cálculo II", professor: "Helena Martins", schedule: [{ day: "seg", time: "8h" }, { day: "qua", time: "8h" }], credits: 6, absences: 3, target: 6 },
  { id: "ed", code: "COM0210", name: "Estruturas de Dados", professor: "Ricardo Faria", schedule: [{ day: "ter", time: "10h" }, { day: "qui", time: "10h" }], credits: 4, absences: 5, target: 6 },
  { id: "bd", code: "COM0231", name: "Banco de Dados", professor: "Marina Duarte", schedule: [{ day: "qua", time: "14h" }], credits: 4, absences: 2, target: 6 },
  { id: "al", code: "MAT0135", name: "Álgebra Linear", professor: "Paulo Nogueira", schedule: [{ day: "seg", time: "10h" }, { day: "sex", time: "14h" }], credits: 4, absences: 6, target: 6 },
  { id: "es", code: "COM0302", name: "Engenharia de Software", professor: "Camila Reis", schedule: [{ day: "sex", time: "14h" }], credits: 2, absences: 1, target: 6 },
  { id: "ing", code: "LET0020", name: "Inglês Instrumental", professor: "Daniel Souza", schedule: [{ day: "qui", time: "16h" }], credits: 2, absences: 0, customLimit: 5, target: 7 },
];

export const limitOf = (s: Subject) => s.customLimit ?? 2 * s.credits - 1;

export type Tone = "ok" | "warn" | "danger";
export const toneOf = (used: number, limit: number): Tone => {
  const r = used / limit;
  return r >= 0.85 ? "danger" : r >= 0.6 ? "warn" : "ok";
};

export const grades: SubjectGrade[] = [
  {
    subjectId: "calc2",
    assessments: [
      { label: "P1", weight: 0.4, score: 7.5 },
      { label: "P2", weight: 0.4 },
      { label: "Listas", weight: 0.2, score: 8.4 },
    ],
  },
  {
    subjectId: "ed",
    assessments: [
      { label: "P1", weight: 0.4, score: 6.0 },
      { label: "P2", weight: 0.4, score: 5.2 },
      { label: "Projeto", weight: 0.2, score: 9.0 },
    ],
  },
  {
    subjectId: "bd",
    assessments: [
      { label: "P1", weight: 0.5, score: 8.5 },
      { label: "Projeto", weight: 0.5, score: 7.0 },
    ],
  },
  {
    subjectId: "al",
    assessments: [
      { label: "P1", weight: 0.5, score: 4.6 },
      { label: "P2", weight: 0.5 },
    ],
  },
  {
    subjectId: "es",
    assessments: [
      { label: "Projeto", weight: 0.6, score: 9.0 },
      { label: "Relatório", weight: 0.4, score: 8.5 },
    ],
  },
  {
    subjectId: "ing",
    assessments: [
      { label: "Oral", weight: 0.5, score: 8.0 },
      { label: "Escrita", weight: 0.5, score: 7.5 },
    ],
  },
];

export function currentAverage(g: SubjectGrade): number {
  const done = g.assessments.filter((a) => a.score !== undefined);
  const weight = done.reduce((s, a) => s + a.weight, 0);
  if (weight === 0) return 0;
  return done.reduce((s, a) => s + (a.score as number) * a.weight, 0) / weight;
}

export function neededFor(g: SubjectGrade, target: number): number | null {
  const done = g.assessments.filter((a) => a.score !== undefined);
  const remaining = g.assessments.filter((a) => a.score === undefined);
  const remainingWeight = remaining.reduce((s, a) => s + a.weight, 0);
  if (remainingWeight === 0) return null;
  const earned = done.reduce((s, a) => s + (a.score as number) * a.weight, 0);
  return (target - earned) / remainingWeight;
}

export const remainingSubjects: RemainingSubject[] = [
  { code: "COM0410", name: "Sistemas Operacionais", credits: 4, term: 1, requirement: "Estruturas de Dados" },
  { code: "COM0420", name: "Redes de Computadores", credits: 4, term: 1 },
  { code: "MAT0140", name: "Cálculo Numérico", credits: 4, term: 1, requirement: "Cálculo II" },
  { code: "COM0430", name: "Inteligência Artificial", credits: 4, term: 2, requirement: "Álgebra Linear" },
  { code: "COM0440", name: "Compiladores", credits: 4, term: 2 },
  { code: "COM0450", name: "Engenharia de Software II", credits: 4, term: 2, requirement: "Engenharia de Software" },
  { code: "COM0460", name: "TCC I", credits: 2, term: 3 },
  { code: "COM0470", name: "TCC II", credits: 2, term: 4, requirement: "TCC I" },
];

export const notificationPrefs: NotificationPref[] = [
  { id: "prazos", label: "Prazos de provas e trabalhos", description: "Avisa antes de cada entrega e dia de prova.", enabled: true },
  { id: "faltas", label: "Limite de faltas", description: "Alerta ao se aproximar do limite de cada matéria.", enabled: true },
  { id: "resumo", label: "Resumo semanal", description: "Um panorama da semana todo domingo à noite.", enabled: true },
];

const inDays = (n: number) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d;
};

const raw: Omit<AppEvent, "date">[] = [
  { id: "e1", subjectId: "al", title: "Prova 2", type: "Prova", days: 2 },
  { id: "e2", subjectId: "calc2", title: "Lista de exercícios 5", type: "Trabalho", days: 3 },
  { id: "e3", subjectId: "bd", title: "Modelagem relacional", type: "Seminário", days: 6 },
  { id: "e4", subjectId: "ed", title: "Projeto de árvores", type: "Trabalho", days: 9 },
  { id: "e5", subjectId: "es", title: "Relatório de requisitos", type: "Trabalho", days: 11 },
  { id: "e6", subjectId: "ed", title: "Prova 2", type: "Prova", days: 13 },
  { id: "e7", subjectId: "calc2", title: "Prova 2", type: "Prova", days: 16 },
  { id: "e8", subjectId: "bd", title: "Prova 2", type: "Prova", days: 20 },
  { id: "e9", subjectId: "ing", title: "Apresentação oral", type: "Seminário", days: 24 },
];

export const events: AppEvent[] = raw.map((e) => ({ ...e, date: inDays(e.days) }));

export const semester = { label: "2026.2", weeks: 18, current: 14 };
