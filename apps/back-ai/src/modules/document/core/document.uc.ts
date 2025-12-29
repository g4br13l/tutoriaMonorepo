import type { QuestionEntityT } from '../../questions/core/question.entity'
import type { DocumentUcPortT } from './document.ports'
import { isErrRes } from '../../../shared/core/validation/errorTypes'
import { makeOkRes } from '../../../shared/core/validation/response'
import { DocumentEntity } from './document.entity'



export const pdfUc: DocumentUcPortT = (db) => ({

  addPdf: async (pdf) => {

    const pdfEntity = DocumentEntity().make(pdf)
    if (isErrRes(pdfEntity)) return pdfEntity

    const savedPdf = await db.add(pdf)
    if (isErrRes(savedPdf)) return savedPdf

    return savedPdf
  },


  pdfToQuestionsAi: async (pdf) => {

    const pdfEntity = DocumentEntity().make(pdf)
    if (isErrRes(pdfEntity)) return pdfEntity

    const savedPdf = await db.add(pdf)
    if (isErrRes(savedPdf)) return savedPdf

    // TODO: Call the AI service to transform the PDF to structured questions.
    // TODO: Get the results and save structured questions and return it.
    // Mock of described above
    const questions: QuestionEntityT[] = [{
      id: '1',
      statement: 'What is the result of 2 + 2',
      options: [
        { option: '3', correct: false },
        { option: '4', correct: true },
      ],
    }]

    return makeOkRes(questions)
  },

})
