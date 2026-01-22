// /* eslint-disable 'no-restricted-imports' */
// import type { Table } from 'drizzle-orm'
// import { circuitsTb } from './circuitsTb/circuits.tb'
// import { circuitsTbData } from './circuitsTb/circuitsTb.data'
// import { circuitsTbSeed } from './circuitsTb/circuitsTb.seed'
// import type { DbT } from './tbs'



// type TbGroupT = {
//   [tableName: string]: {
//     table: Table
//     data: unknown[]
//     seed: (db: DbT) => Promise<void>
//   }
// }


// export const tbGroups = [
//   {
//     circuitsTb: {
//       table: circuitsTb,
//       data: circuitsTbData,
//       seed: circuitsTbSeed,
//     },
//   },
//   /*  {

//   } */
// ] satisfies TbGroupT[]

