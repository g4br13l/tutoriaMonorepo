


export function currencyFormat(amount: string | number) {

  amount = typeof amount === 'string' ? amount : amount.toString()
  const numberAmount = Number.parseFloat(amount)
  const formatter = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })

  return formatter.format(numberAmount)
}
