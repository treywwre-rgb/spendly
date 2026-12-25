//
import { getExpenses } from "../lib/expenses"
import { formatMoney, sum } from "../lib/helpers"

export default async function HomePage() {
  const expenses = await getExpenses()
  
  return (
    <main>
      <h1>Spendly</h1>
      <section className="card">
        <div className="list-header">
          <h2>All Expenses</h2>
          <p className="total">{formatMoney(sum(expenses))}</p>

        </div>
      <ul className="expense-list">
        {expenses.map((amount) => (
         <li key = {amount.id} className="expense">
          <div>
            <p className="expense-title">{amount.title}</p>
            <p className="muted">{amount.category} · {amount.date}</p>
          </div>
          <p className="expense-amount">{formatMoney(amount.amount)}</p>
         </li> 
        ))}
      </ul>
      </section>
    </main>


  )
  
  
  
}
