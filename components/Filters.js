"use client"

import { formatMonth } from "@/lib/helpers"
import { useRouter } from "next/navigation"

export default function Filters({ months, month, catergory }) {
    const router = useRouter()

    function handleMonthChange(event) {
        router.push(`/month/${event.target.value}&category=${catergory}`)
    }

    function handleCategoryChange(event) {
        router.push(`/month/${month}&category=${event.target.value}`)
    }

    return (
        <div className="filters">
            <select value={month} onChange={handleMonthChange}>
                {months.map(m => (
                    <option key={m} value={m}>{formatMonth(m)}</option>
                ))}
            </select>
            <select value={catergory} onChange={handleCategoryChange}>
                <option value="all">All Categories</option>
                {CATEGORIES.map((name) => {
                    <option key={name}>{name}</option>
                })}
            </select>
        </div>
    )
}

