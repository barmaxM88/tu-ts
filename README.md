# TU — Terminal Utility (TypeScript)

Simple terminal utility written in TypeScript for Node.js.

The program allows you to create, change, delete, and list text records.  
All data is stored locally in a JSON file (`records.json`).

---

## Project Structure

```
tu-ts/
├─ src/
│  └─ main.ts        # main TypeScript code
├─ records.json      # local storage for records
├─ package.json      # project dependencies
├─ tsconfig.json     # TypeScript compiler options
└─ .gitignore        # ignores node_modules/
```

---

## Features

- `create` — create a new record  
- `change` — update an existing record by id  
- `delete` — delete a record by id  
- `list` — show all records  

---

## Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd tu-ts
```

2. Install dependencies:

```bash
npm install
```

---

## Usage

Run commands using `ts-node`:

```bash
# Create a record
ts-node src/main.ts create "My first record"

# List all records
ts-node src/main.ts list

# Change a record by id
ts-node src/main.ts change 1 "Updated record"

# Delete a record by id
ts-node src/main.ts delete 1
```

---

## Notes

- `records.json` is created empty by default (`[]`) and will store all records.  
- No need to include `node_modules/` in the repository — dependencies are restored via `npm install`.  
- The utility works entirely in the terminal and does not require a database.
