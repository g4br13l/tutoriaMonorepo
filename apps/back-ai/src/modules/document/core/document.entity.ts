import { makeErrRes, makeOkRes } from '../../../shared/core/validation/response'



export type DocumentEntityT = {
  id: string
  name: string
  size: number
  type: 'pdf' | 'docx' | 'json' | 'html'
  // chat: boolean
  // parseTo: 'questionList' | 'examAnnouncementQuestionList'
}


export function DocumentEntity() {

  function make(pdf: DocumentEntityT) {

    if (validateName(pdf.name)) return makeErrRes([
      { tag: 'PDFWithNameTooShortError', layer: 'domain' },
    ])
    return makeOkRes(pdf)
  }

  function validateName(name: DocumentEntityT['name']) {

    return name.length <= 3
  }


  return { make }
}

/* * */
