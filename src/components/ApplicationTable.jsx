import { useMemo, useState } from "react"

export default function ApplicationTable({ applications, onDelete }) {

  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState("All")

  const filtered = useMemo(() => {
    return applications.filter((app) => {
      const matchSearch =
        app.company.toLowerCase().includes(search.toLowerCase()) ||
        app.role.toLowerCase().includes(search.toLowerCase())

      const matchStatus =
        filterStatus === "All" ? true : app.status === filterStatus

      return matchSearch && matchStatus
    })
  }, [applications, search, filterStatus])

  const badge = (status) => {
    switch (status) {
      case "Interview": return "bg-yellow-500/20 text-yellow-400"
      case "Offer": return "bg-green-500/20 text-green-400"
      case "Rejected": return "bg-red-500/20 text-red-400"
      default: return "bg-sky-500/20 text-sky-400"
    }
  }

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">

      <div className="flex justify-between items-center mb-5">
        <h2 className="text-2xl font-bold">Applications</h2>

        <span className="text-sm bg-slate-800 px-4 py-2 rounded-xl">
          {filtered.length} items
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">

        <input
          placeholder="Search company / role"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-slate-950 border border-slate-700 px-4 py-3 rounded-xl"
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-slate-950 border border-slate-700 px-4 py-3 rounded-xl"
        >
          <option>All</option>
          <option>Applied</option>
          <option>Interview</option>
          <option>Offer</option>
          <option>Rejected</option>
        </select>

      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <div className="text-5xl mb-3">📭</div>
          No applications found
        </div>
      ) : (

        <div className="space-y-3">

          {filtered.map((app) => (
            <div
              key={app.id}
              className="flex justify-between items-center bg-slate-950 border border-slate-800 p-4 rounded-2xl hover:scale-[1.01] transition"
            >

              <div>
                <p className="font-semibold">{app.company}</p>
                <p className="text-slate-400 text-sm">{app.role}</p>
                <p className="text-xs text-slate-500 mt-1">
                  {app.appliedDate}
                </p>
              </div>

              <div className="flex items-center gap-3">

                <span className={`text-xs px-3 py-1 rounded-full ${badge(app.status)}`}>
                  {app.status}
                </span>

                <button
                  onClick={() => onDelete?.(app.id)}
                  className="text-red-400 hover:text-red-300 text-sm"
                >
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  )
}