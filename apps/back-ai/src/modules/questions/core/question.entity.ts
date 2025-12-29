import { makeErrRes, makeOkRes } from '../../../../shared/core/validation/response'



type OptionT = {
  option: string
  correct: boolean
  why?: string
}

export type QuestionEntityT = {
  id: string
  statement: string
  options: OptionT[]
}


export function questionEntity() {

  function make(question: QuestionEntityT) {

    if (question.statement.length <= 3) return makeErrRes([
      { tag: 'QuestionWithoutStatementError', layer: 'domain' },
    ])

    return makeOkRes(question)
  }

  return { make }
}



/* const questionRes = questionEntity().make({
  id: '1',
  statement: 'What is',
  options: [
    { option: '2', correct: false },
    { option: '4', correct: true },
  ],
})


console.log('docRes:', questionRes) */
