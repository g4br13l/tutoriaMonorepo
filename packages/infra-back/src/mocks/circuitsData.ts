import { circuitStatusEntity, type CircuitT } from '@repo/core/all'



export function circuitsData() {

  const { getStatusById } = circuitStatusEntity()
  const circuitStatusTwo = getStatusById(2)
  const circuitStatusThree = getStatusById(3)
  const circuitStatusFour = getStatusById(4)

  const mockData: CircuitT[] | undefined = [
    {
      id: '1',
      publicExam: 'Polícia Civil - SP',
      title: 'Agente Policial',
      roles: 1_300,
      salary: 4_500,
      subjects: 50,
      phases: 20,
      questions: 1_000,
      status: circuitStatusFour,
      career: 'Segurança Pública',
    },
    {
      id: '2',
      publicExam: 'Polícia Civil - SP',
      title: 'Delegado de Polícia',
      roles: 552,
      salary: 15_038,
      subjects: 50,
      phases: 20,
      questions: 1_000,
      status: circuitStatusThree,
      career: 'Segurança Pública',
    },
    {
      id: '3',
      publicExam: 'Polícia Civil - SP',
      title: 'Escrivão de Polícia',
      roles: 1_300,
      salary: 5_879,
      subjects: 50,
      phases: 20,
      questions: 1_000,
      status: circuitStatusTwo,
      career: 'Segurança Pública',
    },
    {
      id: '4',
      publicExam: 'Polícia Civil - SP',
      title: 'Investigador de Polícia',
      roles: 1_200,
      salary: 5_880,
      subjects: 50,
      phases: 20,
      questions: 1_000,
      status: circuitStatusThree,
      career: 'Segurança Pública',
    },
    {
      id: '5',
      publicExam: 'Polícia Civil - SP',
      title: 'Agente de Telecom Policial',
      roles: 600,
      salary: 5_526,
      subjects: 50,
      phases: 20,
      questions: 1_000,
      status: circuitStatusTwo,
      career: 'Segurança Pública',
    },
    {
      id: '6',
      publicExam: 'Polícia Civil - SP',
      title: 'Perito Criminal',
      roles: 450,
      salary: 8_500,
      subjects: 50,
      phases: 20,
      questions: 1_000,
      status: circuitStatusThree,
      career: 'Segurança Pública',
    },
    {
      id: '7',
      publicExam: 'Polícia Civil - SP',
      title: 'Papiloscopista Policial',
      roles: 380,
      salary: 5_500,
      subjects: 50,
      phases: 20,
      questions: 1_000,
      status: circuitStatusFour,
      career: 'Segurança Pública',
    },
    {
      id: '8',
      publicExam: 'Polícia Civil - SP',
      title: 'Comissário de Polícia',
      roles: 280,
      salary: 12_000,
      subjects: 50,
      phases: 20,
      questions: 1_000,
      status: circuitStatusThree,
      career: 'Segurança Pública',
    },
    {
      id: '9',
      publicExam: 'Polícia Rodoviária Federal',
      title: 'Policial Rodoviário Federal',
      roles: 1_200,
      salary: 7_800,
      subjects: 45,
      phases: 18,
      questions: 900,
      status: circuitStatusFour,
      career: 'Segurança Pública',
    },
    {
      id: '10',
      publicExam: 'Polícia Federal',
      title: 'Policial Federal',
      roles: 800,
      salary: 9_200,
      subjects: 60,
      phases: 25,
      questions: 1_200,
      status: circuitStatusTwo,
      career: 'Segurança Pública',
    },
    {
      id: '11',
      publicExam: 'Polícia Militar - SP',
      title: 'Policial Militar',
      roles: 2_500,
      salary: 4_800,
      subjects: 40,
      phases: 15,
      questions: 800,
      status: circuitStatusThree,
      career: 'Segurança Pública',
    },
    {
      id: '12',
      publicExam: 'SAP - SP',
      title: 'Agente Penitenciário',
      roles: 1_800,
      salary: 4_200,
      subjects: 35,
      phases: 12,
      questions: 700,
      status: circuitStatusFour,
      career: 'Segurança Pública',
    },
    {
      id: '13',
      publicExam: 'TJSP',
      title: 'Oficial de Justiça',
      roles: 650,
      salary: 5_400,
      subjects: 42,
      phases: 16,
      questions: 850,
      status: circuitStatusThree,
      career: 'Poder Judiciário',
    },
    {
      id: '14',
      publicExam: 'TJSP',
      title: 'Analista Judiciário',
      roles: 420,
      salary: 7_500,
      subjects: 55,
      phases: 22,
      questions: 1_100,
      status: circuitStatusTwo,
      career: 'Poder Judiciário',
    },
    {
      id: '15',
      publicExam: 'TJSP',
      title: 'Técnico Judiciário',
      roles: 580,
      salary: 5_200,
      subjects: 38,
      phases: 14,
      questions: 750,
      status: circuitStatusFour,
      career: 'Poder Judiciário',
    },
  ]


  function getEachProp() {

    const title = mockData?.map((m) => m.title) as string[]
    const salary = mockData?.map((m) => m.salary) as number[]

    return { title, salary }
  }


  function getAll() {

    return mockData
  }

  return { getAll, mockData, getEachProp }
}
