import { useState, useEffect } from "react"

import Card from "../components/Card"
import NoticePeriodCard from "../components/NoticePeriodCard"

import ApplicationForm from "../components/ApplicationForm"
import ApplicationTable from "../components/ApplicationTable"

export default function Dashboard() {

  const [lastWorkingDate, setLastWorkingDate] = useState(() => {
  return localStorage.getItem("lastWorkingDate") || ""
})

  const [applications, setApplications] = useState(() => {
    const savedApplications = localStorage.getItem("jobApplications")

    return savedApplications ? JSON.parse(savedApplications) : []
  })

  useEffect(() => {
    localStorage.setItem("jobApplications", JSON.stringify(applications))
  }, [applications])
  useEffect(() => {
  localStorage.setItem("lastWorkingDate", lastWorkingDate)
}, [lastWorkingDate])

  const addApplication = (newApplication) => {
    setApplications((prev) => [newApplication, ...prev])
  }

  // ✅ FIXED: DELETE FUNCTION ADDED
  const deleteApplication = (id) => {
    setApplications((prev) =>
      prev.filter((app) => app.id !== id)
    )
  }

  const totalApplications = applications.length

  const totalInterviews = applications.filter(
    (app) => app.status === "Interview"
  ).length

  const totalOffers = applications.filter(
    (app) => app.status === "Offer"
  ).length

  const goalProgress =
    totalApplications === 0
      ? 0
      : Math.min(100, Math.round((totalApplications / 20) * 100))

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  const hour = new Date().getHours()

  let greeting = "Good Evening"
  if (hour < 12) greeting = "Good Morning"
  else if (hour < 18) greeting = "Good Afternoon"

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">

      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-linear-to-br from-slate-900 via-slate-900 to-slate-800 p-6 md:p-10">

        <div className="absolute top-0 right-0 h-60 w-60 rounded-full bg-sky-500/10 blur-3xl" />

        <p className="text-sky-400 font-medium">{today}</p>

        <h1 className="mt-3 text-4xl md:text-6xl font-bold">
          {greeting} 👋
        </h1>

        <h2 className="mt-4 text-2xl md:text-4xl font-semibold">
          Job Hunt Survival Dashboard
        </h2>

        <p className="mt-4 max-w-3xl text-slate-400">
          Track applications, manage interviews, monitor notice period, and land your next opportunity.
        </p>

        <div className="mt-8">
          <label className="block mb-2 text-slate-400">
            Last Working Day
          </label>

  <input
  type="date"
  value={lastWorkingDate}
  onChange={(e) => setLastWorkingDate(e.target.value)}
  className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white"
  onFocus={(e) => e.target.showPicker?.()}
    onKeyDown={(e) => e.preventDefault()}

/>
        </div>
      </section>

      {/* STATS */}
      <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <Card>
          <p className="text-slate-400">Applications</p>
          <h2 className="text-4xl font-bold mt-2">{totalApplications}</h2>
        </Card>

        <Card>
          <p className="text-slate-400">Interviews</p>
          <h2 className="text-4xl font-bold mt-2">{totalInterviews}</h2>
        </Card>

        <Card>
          <p className="text-slate-400">Offers</p>
          <h2 className="text-4xl font-bold mt-2">{totalOffers}</h2>
        </Card>

        <Card>
          <p className="text-slate-400">Goal Progress</p>
          <h2 className="text-4xl font-bold mt-2">{goalProgress}%</h2>
        </Card>

      </section>

      {/* NOTICE */}
      <section className="mt-8 grid gap-4 lg:grid-cols-3">

        <div className="lg:col-span-2">
          <NoticePeriodCard lastWorkingDate={lastWorkingDate} />
        </div>

        <Card>
          <h3 className="text-xl font-semibold">Quick Insights</h3>

          <div className="mt-5 space-y-4">
            <div>
              <p className="text-slate-400 text-sm">Applications</p>
              <p className="font-medium">{totalApplications}</p>
            </div>

            <div>
              <p className="text-slate-400 text-sm">Interviews</p>
              <p className="font-medium">{totalInterviews}</p>
            </div>

            <div>
              <p className="text-slate-400 text-sm">Offers</p>
              <p className="font-medium">{totalOffers}</p>
            </div>
          </div>
        </Card>

      </section>

      {/* FORM */}
      <section className="mt-8">
        <ApplicationForm onAdd={addApplication} />
      </section>

      {/* TABLE */}
      <section className="mt-8">

        {/* ✅ FIXED: onDelete PASS ADDED */}
        <ApplicationTable
          applications={applications}
          onDelete={deleteApplication}
        />

      </section>

    </div>
  )
}