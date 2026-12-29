
import { getExpenses, getBudget } from "../lib/expenses"
import { CATEGORIES } from "@/lib/categories"
import { formatMoney, sum, getMonths, formatMonth } from "../lib/helpers"
import Filters from "@/components/Filters"
import Link from "next/link"
import DeleteButton from "../components/DeleteButton"
import BudgetBar from "../components/BudgetBar"


export default async function HomePage({ searchParams }) {
  const filters = await searchParams;
  const expenses = await getExpenses();
  const budget = await getBudget();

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
      <h2>{formatMonth(month)} budgets</h2>
      {CATEGORIES.map(name => (
        <BudgetBar
          key={name}
          category={name}
          spent={sum(shownExpenses.filter(expense => expense.category === name))}
          budget={budget[name] ?? 0}
        />
      ))}
      </section>


      <section className="card">
        <div className="list-header">
          <h2>{category === "all" ? "All Expenses" : category}</h2>
          <p className="total">{formatMoney(sum(shownExpenses))}</p>
        </div>

        {shownExpenses.length === 0 && <p className="muted">Nothing here yet.</p>}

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
  
  
  
