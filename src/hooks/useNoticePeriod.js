import { useMemo } from "react"

export default function useNoticePeriod(lastWorkingDate) {

  return useMemo(() => {

    if (!lastWorkingDate) {
      return {
        daysLeft: "--",
        progress: 0,
        status: "Not Started"
      }
    }

    const today = new Date()

    const endDate = new Date(lastWorkingDate)

    const difference =
      Math.ceil(
        (endDate - today) /
        (1000 * 60 * 60 * 24)
      )

    let status = "In Progress"

    if (difference <= 15)
      status = "Final Countdown"

    if (difference <= 0)
      status = "Completed"

    return {
      daysLeft: difference,
      progress: Math.max(
        0,
        Math.min(
          100,
          ((90 - difference) / 90) * 100
        )
      ),
      status
    }

  }, [lastWorkingDate])

}