import { connection } from "next/server";
import { getExpenses } from "@/lib/expenses";
import { CATEGORIES } from "@/lib/categories";
import { formatMoney, formatMonth, sum, getMonths } from "@/lib/helpers";

export default async function ReportsPage() {
    await connection();
    const expenses = await getExpenses();
    const months = getMonths(expenses);

    return (
        <main>
            <h1>Monthly Reports</h1>
            {months.map((month, index) => {
                const monthExpenses = expenses.filter((expense) =>
                    expense.date.startsWith(month)
                );
                const total = sum(monthExpenses.map((expense) => expense.amount));
                
                const breakdown = CATEGORIES.map((name) => ({
                    category: name,
                    amount: sum(
                        monthExpenses
                            .filter((expense) => expense.category === name)
                            
                    )
                }))
                    .filter((row) => row.amount > 0)
                    .sort((a, b) => b.amount - a.amount);

                    const previousMonth = months[index + 1];
                    let difference = 0;
                    if (previousMonth) {
                        const previousMonthExpenses = expenses.filter((expense) =>
                            expense.date.startsWith(previousMonth)
                        );
                        const previousTotal = sum(previousMonthExpenses.map((expense) => expense.amount));
                        difference = total - previousTotal;
                    }
                    return ( 
                        <section key={month} className="card">
                            <div className="list-header">
                                <h2>{formatMonth(month)}</h2>
                                <p className="total">{formatMoney(total)}</p>
                            </div>
                            {previousMonth && (
                                <p className={difference > 0 ? "change up" : "change down"}>{formatMoney(Math.abs(difference))} 
                                {difference > 0 ? "more" : "less"} than {" "} 
                                {formatMonth(previousMonth)} 
                                </p>
                            )}
                            <p className="muted">
                                Top categories: {breakdown[0].category}
                            </p>
                            <table className="report">
                                <thead>
                                    <tr>
                                        <th>Category</th>
                                        <th>Spent</th>
                                        <th>Share</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {breakdown.map((row) => (
                                        <tr key={row.category} className={row.amount === 0 ? "muted" : ""}>
                                            <td>{row.category}</td>
                                            <td>{formatMoney(row.amount)}</td>
                                            <td>{Math.round((row.amount / total) * 100)}%</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            
                        </section>

                    )
            })}
        </main>
    );
}