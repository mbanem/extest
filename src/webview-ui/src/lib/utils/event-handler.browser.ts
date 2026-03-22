export type TPayloadValue = string | number // add other value types
export type TPayload = Record<string, TPayloadValue>

export const vscode =
  // @ts-expect-error 
  typeof acquireVsCodeApi !== 'undefined'
    // @ts-expect-error
    ? acquireVsCodeApi()
    : {
      postMessage: (msg: any) => console.log('[DEV]', msg)
    }
// export function getVsCodeApi() {
//   // @ts-expect-error
//   if (typeof acquireVsCodeApi !== 'undefined') {
//     // @ts-expect-error
//     return acquireVsCodeApi()
//   }

//   // fallback for dev
//   return {
//     postMessage: (msg: any) => {
//       console.log('[DEV]', msg)
//     }
//   }
// }

// export const vscode = getVsCodeApi()
