import * as fs from "fs";
import * as path from "path";

// Определяем тип записи
interface Record {
    id: number;
    title: string;
}

const fileName = path.join(__dirname, "../records.json");

// Загружаем записи из файла
function loadRecords(): Record[] {
    try {
        const data = fs.readFileSync(fileName, "utf-8");
        if (!data) return [];  // пустой файл — возвращаем пустой массив
        return JSON.parse(data) as Record[];
    } catch (err) {
        return []; // файл не найден или ошибка — возвращаем пустой массив
    }
}

// Сохраняем записи в файл
function saveRecords(records: Record[]) {
    fs.writeFileSync(fileName, JSON.stringify(records, null, 2), "utf-8");
}

// Генерация нового ID
function nextID(records: Record[]): number {
    let max = 0;
    for (const r of records) {
        if (r.id > max) max = r.id;
    }
    return max + 1;
}

// Основной код
const args = process.argv.slice(2);
if (args.length < 1) {
    console.log("Usage: ts-node main.ts [create|change|delete|list]");
    process.exit(1);
}

const command = args[0];
const records = loadRecords();

switch (command) {
    case "create":
        if (args.length < 2) {
            console.log("Provide text");
            process.exit(1);
        }
        const newRecord: Record = { id: nextID(records), title: args[1] };
        records.push(newRecord);
        saveRecords(records);
        console.log("Created");
        break;

    case "change":
        if (args.length < 3) {
            console.log("Usage: ts-node main.ts change <id> \"new text\"");
            process.exit(1);
        }
        const changeId = parseInt(args[1]);
        const newText = args[2];
        const recordToChange = records.find(r => r.id === changeId);
        if (!recordToChange) {
            console.log("Not found");
            process.exit(1);
        }
        recordToChange.title = newText;
        saveRecords(records);
        console.log("Changed");
        break;

    case "delete":
        if (args.length < 2) {
            console.log("Usage: ts-node main.ts delete <id>");
            process.exit(1);
        }
        const deleteId = parseInt(args[1]);
        const newRecords = records.filter(r => r.id !== deleteId);
        if (newRecords.length === records.length) {
            console.log("Not found");
            process.exit(1);
        }
        saveRecords(newRecords);
        console.log("Deleted");
        break;

    case "list":
        if (records.length === 0) {
            console.log("No records");
        } else {
            for (const r of records) {
                console.log(`[${r.id}] ${r.title}`);
            }
        }
        break;

    default:
        console.log("Unknown command");
}