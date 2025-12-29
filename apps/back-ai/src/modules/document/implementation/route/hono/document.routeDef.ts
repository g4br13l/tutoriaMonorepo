import z from 'zod'



const getDocAiSchema = z.object({
  params: z.object({
    id: z.string(),
    prompt: z.string(),
  }),
  response: z.object({
    id: z.string(),
    aiResponse: z.string(),
  }),
})

