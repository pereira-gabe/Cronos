// FIXME(prototype): hardcoded dummy credential. It only exists to demonstrate the frontend flow.
// Anyone who opens the JS bundle can read this file: never put a real credential here.
// Remove it once the backend exists (TODO(api): POST /auth/login).
export const DUMMY_USER = {
  name: "Aluno Demo",
  email: "demo@cronos.app",
  password: "cronos123",
} as const;
