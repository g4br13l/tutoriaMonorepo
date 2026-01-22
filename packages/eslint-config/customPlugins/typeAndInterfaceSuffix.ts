

// /**
//  * Plugin for check and correct the Type and Interface name convention.
//  */

// const suffixAutoCorrect = {

//   meta: {
//     type: 'suggestion',
//     docs: {
//       description: 'Enforce type names to end with T and interfaces with I',
//       category: 'Stylistic Issues',
//       recommended: false,
//     },
//     fixable: 'code',
//     schema: [],
//     messages: {
//       typeShouldEndWithT: 'Type \'{{name}}\' should end with \'T\'.',
//       interfaceShouldEndWithI: 'Interface \'{{name}}\' should end with \'I\'.',
//     },
//   },

//   create(context) {

//     function checkSuffix(node, messageId, suffix) {

//       const name = node.id.name
//       if (name.endsWith(suffix)) return
//       context.report({
//         node: node.id,
//         messageId,
//         data: { name },
//         fix(fixer) {

//           return fixer.replaceText(node.id, `${name}${suffix}`)
//         },
//       })
//     }

//     return {
//       TSTypeAliasDeclaration(node) {

//         checkSuffix(node, 'typeShouldEndWithT', 'T')
//       },
//       TSInterfaceDeclaration(node) {

//         checkSuffix(node, 'interfaceShouldEndWithI', 'I')
//       },
//     }
//   },
// }


// export default {
//   rules: {
//     'type-interface-suffix': suffixAutoCorrect,
//   },
// }
