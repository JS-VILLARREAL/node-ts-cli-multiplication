# Node.js TypeScript CLI - Multiplication Tables

A command-line interface (CLI) built with **Node.js** and **TypeScript** to generate multiplication tables.  
You can set the base, limit, output folder, and choose to display results in the console or save them as `.txt` files.

## 🚀 Features

- Generate multiplication tables from any number
- Set custom limit for the table
- Choose output folder for `.txt` files
- Option to display results directly in the console
- Validations for input arguments

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/USERNAME/node-ts-cli-multiplication.git
cd node-ts-cli-multiplication
```

Install dependencies:

```bash
npm install
```

## 🛠 Usage

Run the CLI:

```bash
npx ts-node src/index.ts --base=5 --limit=10 --show --output=outputs
```

### Options

| Option     | Alias | Type    | Default   | Description                          |
| ---------- | ----- | ------- | --------- | ------------------------------------ |
| `--base`   | `-b`  | number  | required  | Multiplication table base            |
| `--limit`  | `-l`  | number  | `10`      | Multiplication table limit           |
| `--show`   | `-s`  | boolean | `false`   | Show multiplication table in console |
| `--output` | `-o`  | string  | `outputs` | Output folder for `.txt` files       |

Example:

```bash
npx ts-node src/index.ts -b 7 -l 12 -s -o my-tables
```

## 📜 License

This project is licensed under the MIT License.
