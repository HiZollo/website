import { CalcError, Calculator } from '@hizollo/calculator';

const calculator = new Calculator();

// Same wording as Junior-HiZollo's src/commands/Calc.ts
const MESSAGES: Partial<Record<string, string>> = {
  InvalidCharacter: '未知的字元',
  InvalidOperator: '未知的運算子',
  InvalidNumber: '不是正確的數字',
  PositionNotationError: '不是這個進位制該有的數字',
  ExtraTrailingTokens: '這個運算式的尾端多了不該有的東西',
  InvalidToken: '未知的常數或函數名稱',
  MissingOpenParenthesis: '缺少左括號',
  MissingCloseParenthesis: '缺少右括號',
  NotANumber: '應該要是數字，但它不是',
  MissingExpressions: '這個運算式的尾端缺少了一些東西',
  StackOverFlow: '你的運算式太長了，請你考慮分段計算，不然我的腦袋要爆了。',
};

export type CalcResult = { value: string } | { error: string; position: number };

export function calc(formula: string): CalcResult {
  try {
    return { value: `${calculator.calculate(formula)}` };
  } catch (e) {
    // Some functions throw plain errors, such as gcd(inf, 2)
    const known = e instanceof CalcError ? e : undefined;
    return {
      error: (known && MESSAGES[known.code]) ?? '這個算式沒有辦法計算',
      position: known && known.position >= 0 ? known.position : formula.length,
    };
  }
}
