//
import { getExpenses } from "../lib/expenses"

export default async function HomePage() {
  const expenses = await getExpenses()
  
  return (
    <main>
      <h1>Spendly</h1>
      <ul className="expense-list">
        {expenses.map((amount) => (
         <li key = {amount.id} className="expense">
          <div>
            <p className="expense-title">{amount.title}</p>
            <p className="muted">{amount.catergory}</p>
          </div>
         </li> 
        ))}
      </ul>
    </main>


  )
  
  
  
}
