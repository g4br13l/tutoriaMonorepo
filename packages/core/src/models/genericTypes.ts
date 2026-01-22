


export type ConstDataT<TTags = string> = {
  id: number
  name: string
  label: string
  tags?: TTags[] | readonly TTags[]
}
