import type { OkOrErrAsyncT } from '../../../shared/core/validation/response'
import type { QuestionEntityT } from '../../questions/core/question.entity'
import type { DocumentEntityT } from './document.entity'



export type DocumentUcPortT = (db: ReturnType<DocumentDbPortT>, ai?: unknown) => {
  addPdf: (pdf: DocumentEntityT) => OkOrErrAsyncT<DocumentEntityT>
  pdfToQuestionsAi: (pdf: DocumentEntityT) => OkOrErrAsyncT<QuestionEntityT[]>
}

export type DocumentDbPortT = () => {
  add: (pdf: DocumentEntityT) => OkOrErrAsyncT<DocumentEntityT>
  getAll: () => OkOrErrAsyncT<DocumentEntityT[]>
}

/* export type DocumentRoutePortT = {
  handler:
} */
