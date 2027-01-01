import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { Compiler } from '@hizollo/hzscript';
import { useStdlib as resolveStdlib } from '@hizollo/hzscript-stdlib';

const CORE = `
var _output = "", _exitCode = 0;
function _start() {}
function _write(text) { _output += text; }
function _panic(e) {
  if (_output && !_output.endsWith("\\n")) _output += "\\n";
  _exitCode = 1;
  switch (e.code) {
    case "MODULE_FUNCTION_NOT_FOUND": _output += "錯誤：找不到名為 " + e.data.fn + " 的函式"; break;
    case "NOT_A_MODULE_FUNCTION": _output += "錯誤：找不到名為 " + e.data.name + " 的函式"; break;
    case "INVALID_FORMAT_TEMPLATE": _output += "格式字串的型別必須是字串，卻得到 " + e.data.received; break;
    default: _output += "錯誤：" + e.message;
  }
}
function _end() {}
`;

export const hzsIncludes: Record<string, string> = {
  core: `code:${CORE}`,
  ...Object.fromEntries(
    Object.entries(resolveStdlib(['io', 'Math', 'time'])).map(([name, path]) => [name, `code:${readFileSync(path, 'utf-8')}`])
  ),
};

const compiler = new Compiler({ includes: hzsIncludes });

export function runHzs(code: string): string {
  const { errorCount, errorMessages, build } = compiler.compile(code);
  if (errorCount) return `${errorMessages.textify}\n\n編譯結束，錯誤數量：${errorCount}`;
  const [output, exitCode] = runInNewContext(`${build.full}\n;[_output, _exitCode]`, {}, { timeout: 3000 });
  return `${output}\n\n執行結束，退出代碼 ${exitCode}，用時 3ms`;
}
