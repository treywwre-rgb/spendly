//
import { getExpenses } from "../lib/expenses"
import { formatMoney, sum } from "../lib/helpers"
import Link from "next/link"
import DeleteButton from "../components/DeleteButton"


export default async function HomePage() {
  const expenses = await getExpenses()

  
  return (
    <main>
      <div className="page-header">
        <h1>Expenses</h1>
        <Link href="/expenses/new" className="button">
        Add Expense
        </Link>
      </div>
      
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
          <div className="expense-actions">
            <Link href={`expenses/${amount.id}/edit`}>Edit</Link>
          <DeleteButton id={amount.id} />
          </div>
         </li>
        ))}
      </ul>
      </section>
    </main>


  )
  
  
  
}
