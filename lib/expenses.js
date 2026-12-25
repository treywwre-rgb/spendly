import "server-only"
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"

const expensesFile = path.join(process.cwd(), "data",
"expenses.json")

export async function getExpenses() {
    const text = await readFile(expensesFile, "utf8")
    return JSON.parse(text)
}

export async function saveExpenses(expenses) {
    await writeFile(expensesFile, JSON.stringify(expenses, null, 2))
}