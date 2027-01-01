// shortcut: only the parts used here, delete once @hizollo/calculator lists its types in package.json "exports"
declare module '@hizollo/calculator' {
  export class Calculator {
    calculate(formula: string): number;
  }
  export class CalcError extends Error {
    code: string;
    position: number;
  }
}
