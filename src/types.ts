import type { Mistake } from './data'

export interface Run {
  mistakes: Mistake[]
  perdeReported: boolean
  hazards: (boolean | null)[]
  answers: (number | null)[]
}

export interface SceneProps {
  run: Run
  addMistake: (m: Mistake) => void
  update: (patch: Partial<Run>) => void
  next: () => void
  restart: () => void
}

export const emptyRun = (): Run => ({
  mistakes: [],
  perdeReported: false,
  hazards: [],
  answers: [],
})
