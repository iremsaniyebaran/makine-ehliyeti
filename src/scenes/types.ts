import type { Dispatch } from 'react'
import type { Action, State } from '../state'

export interface SceneProps {
  s: State
  dispatch: Dispatch<Action>
}
