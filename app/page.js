//
import { getExpenses } from "../lib/expenses"
import { formatMoney, sum, getMonths } from "../lib/helpers"
import Filters from "@/components/Filters"
import Link from "next/link"
import DeleteButton from "../components/DeleteButton"
import { CATEGORIES } from "@/lib/categories"


export default async function HomePage({ searchParams }) {
  const filters = await searchParams
  const expenses = await getExpenses()

  if (expenses.length === 0) {
    return (
      <main>
        <h1>Expenses</h1>
        <p className="muted">No expenses found.</p>
        <Link href="/expenses/new" className="button">Add Expense</Link>

      </main>
    )
  }
  
const months = getMonths(expenses);
const month = filters.month ?? months[0];
const category = filters.category ?? "all";

const monthExpenses = expenses.filter(expense => expense.date.startsWith(month));
const shownExpenses = category === "all" ? monthExpenses : monthExpenses.filter(expense => expense.category === category)

  return (
    <main>
      <div className="page-header">
        <h1>Expenses</h1>
        <Link href="/expenses/new" className="button">
        Add Expense
        </Link>
      </div>

      <Filters months={months} month={month} category={category} />
      
      <section className="card">
        <div className="list-header">
          <h2>All Expenses</h2>
          <p className="total">{formatMoney(sum(expenses))}</p>

        </div>
      <ul className="expense-list">
        {shownExpenses.map((amount) => (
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
  
  
  
