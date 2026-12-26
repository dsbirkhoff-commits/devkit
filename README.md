# DevKit

A small, dependency-free collection of practical developer utilities. DevKit currently includes JSON formatting and validation, URL-friendly text slugs, and environment-variable checks.

> **Status:** Early public release. APIs and CLI commands may evolve as the project grows.

## Requirements

- Node.js 20 or newer

## Install locally

```bash
npm install
npm link
```

After linking, run `devkit --help` from your terminal.

## Commands

### Format JSON

```bash
devkit json:format data.json
# Rewrite the file in place
devkit json:format data.json --write
```

### Validate JSON

```bash
devkit json:validate data.json
```

### Create a slug

```bash
devkit text:slug "Crème Brûlée & Tools"
# creme-brulee-tools
```

### Check environment variables

Create a `.env.example` file listing required keys, for example:

```dotenv
API_KEY=
DATABASE_URL=
```

Then run:

```bash
devkit env:check
```

DevKit checks whether each listed key exists in the current process environment. It never prints environment values.

## Use as a library

```js
import { formatJson, validateJson, slugify, checkEnv } from '@your-github-name/devkit';

console.log(formatJson('{"hello":"world"}'));
console.log(validateJson('{"hello":"world"}'));
console.log(slugify('Hello, developer!'));
console.log(checkEnv('API_KEY=\n', process.env));
```

## Development

```bash
npm test
npm run check
```

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

MIT. See [LICENSE](LICENSE).
