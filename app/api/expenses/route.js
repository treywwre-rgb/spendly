import { getExpenses } from "../../../lib/expenses"

export async function GET() {
    const expenses = await getExpenses()
    return Response.json(expenses)
}