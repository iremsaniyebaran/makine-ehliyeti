import type { CrisisId, Mistake } from './data'

export interface Run {
  mistakes: Mistake[]
  perdeReported: boolean
  hazards: (boolean | null)[]
  answers: (number | null)[]
  crisisOrder: CrisisId[] // kriz anında öğrencinin seçtiği sıra
  crisisTimedOut: boolean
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
  crisisOrder: [],
  crisisTimedOut: false,
})
