import { getExpenses } from "../../../lib/expenses"

export async function GET() {
    const expenses = await getExpenses()
    return Response.json(expenses)
}

export async function Post(request) {
    const data = await request.json();
    const expense = await createExpense(data);
    return Response.json(expense);
}