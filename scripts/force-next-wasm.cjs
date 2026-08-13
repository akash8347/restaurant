const swcWarningPattern = /experimental\.useWasmBinary is not an option for supported platform .* and will be ignored\./i;
const isUnsupportedPlatform = process.platform === 'win32' && process.arch === 'x64';

if (isUnsupportedPlatform) {
  process.env.NEXT_TEST_WASM = '1';
}

const originalStdoutWrite = process.stdout.write.bind(process.stdout);
const originalStderrWrite = process.stderr.write.bind(process.stderr);
const originalWarn = console.warn.bind(console);

function shouldFilterChunk(chunk) {
  return typeof chunk === 'string' && swcWarningPattern.test(chunk);
}

if (isUnsupportedPlatform) {
  process.stdout.write = function write(chunk, encoding, callback) {
    if (shouldFilterChunk(chunk)) {
      return true;
    }

    return originalStdoutWrite(chunk, encoding, callback);
  };

  process.stderr.write = function write(chunk, encoding, callback) {
    if (shouldFilterChunk(chunk)) {
      return true;
    }

    return originalStderrWrite(chunk, encoding, callback);
  };

  console.warn = (...args) => {
    const message = args.map((value) => String(value)).join(' ');

    if (swcWarningPattern.test(message)) {
      return;
    }

    originalWarn(...args);
  };
}