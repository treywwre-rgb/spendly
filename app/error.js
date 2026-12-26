"use client" 

export default function ErrorPage({ retry }) {
    return (
        <main>
        <h1>Something went wrong</h1>
        <p className="muted">
            We could not load your expenses. 
            Please check data/expenses.json for a typo
        </p>
        <button className="button" 
        onClick={() => retry()}>Try again</button>
        </main>
    )
}
