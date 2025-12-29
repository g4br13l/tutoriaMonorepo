import type { OkOrErrAsyncT } from '../../../../shared/core/validation/response'
import type { QuestionEntityT } from './question.entity'



export type QuestionDbPortT = () => {
  save: (questions: QuestionEntityT[]) => OkOrErrAsyncT<QuestionEntityT[]>
  getAll: () => OkOrErrAsyncT<QuestionEntityT[]>
}
