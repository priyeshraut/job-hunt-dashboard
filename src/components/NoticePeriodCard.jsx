import useNoticePeriod from "../hooks/useNoticePeriod"

export default function NoticePeriodCard({
  lastWorkingDate,
}) {
  const {
    daysLeft,
    progress,
    status,
  } = useNoticePeriod(lastWorkingDate)

  return (
    <div className="
      rounded-3xl
      border
      border-slate-800
      bg-slate-900
      p-6
    ">
      <div className="flex items-center justify-between">

        <div>
          <p className="text-slate-400">
            Notice Period
          </p>

          <h2 className="text-5xl font-bold mt-2">
            {daysLeft}
          </h2>

          <p className="mt-2 text-sky-400">
            {status}
          </p>
        </div>

        <div className="text-5xl">
          ⏳
        </div>

      </div>

      <div className="
        h-3
        bg-slate-800
        rounded-full
        mt-6
        overflow-hidden
      ">
        <div
          className="
            h-full
            bg-sky-500
            transition-all
            duration-700
          "
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      <p className="mt-3 text-sm text-slate-400">
        {Math.round(progress)}% Complete
      </p>
    </div>
  )
}