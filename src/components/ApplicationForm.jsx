import { useState } from "react"

export default function ApplicationForm({ onAdd }) {

  const [company, setCompany] = useState("")
  const [role, setRole] = useState("")
  const [status, setStatus] = useState("Applied")
  const [appliedDate, setAppliedDate] = useState("")
  const [error, setError] = useState("")

  const submitHandler = (e) => {
    e.preventDefault()

    if (!company.trim() || !role.trim()) {
      setError("Company and Role are required")
      return
    }

    setError("")

    onAdd({
      id: Date.now(),

      company,
      role,
      status,

      appliedDate: appliedDate || new Date().toISOString().split("T")[0],

      createdAt: new Date().toLocaleDateString("en-IN"),
      updatedAt: new Date().toLocaleDateString("en-IN")
    })

    setCompany("")
    setRole("")
    setStatus("Applied")
    setAppliedDate("")
  }

  return (
    <form
      onSubmit={submitHandler}
      className="relative overflow-hidden rounded-3xl border border-slate-800 bg-liner-to-br from-slate-900 to-slate-950 p-6 md:p-8"
    >

      <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative z-10">

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Add Application</h2>
            <p className="text-slate-400 mt-1">Track your job journey professionally</p>
          </div>

          <div className="text-4xl animate-pulse">🚀</div>
        </div>

        {error && (
          <div className="mt-4 text-red-400 bg-red-500/10 border border-red-500/30 px-4 py-2 rounded-xl">
            {error}
          </div>
        )}

        <div className="mt-6 grid gap-4 md:grid-cols-4">

          <input
            placeholder="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="rounded-xl bg-slate-950 border border-slate-700 px-4 py-3"
          />

          <input
            placeholder="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-xl bg-slate-950 border border-slate-700 px-4 py-3"
          />

          <input
  type="date"
  value={appliedDate}
  onChange={(e) => setAppliedDate(e.target.value)}
  className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white"
  onFocus={(e) => e.target.showPicker?.()}
    onKeyDown={(e) => e.preventDefault()}

/>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-xl bg-slate-950 border border-slate-700 px-4 py-3"
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>

        </div>

        <button
          className="mt-6 bg-sky-500 hover:bg-sky-400 text-black font-semibold px-6 py-3 rounded-xl transition transform hover:scale-105"
        >
          + Add Application
        </button>

      </div>
    </form>
  )
}