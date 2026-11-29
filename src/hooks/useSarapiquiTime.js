import { useEffect, useState } from 'react'

// The current time in Sarapiquí as "HH:MM" (24 h, so it needs no am/pm), refreshed every 30 s.
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'America/Costa_Rica',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

export function useSarapiquiTime() {
  const [time, setTime] = useState(() => clock.format(new Date()))
  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format(new Date())), 30 * 1000)
    return () => clearInterval(timer)
  }, [])
  return time
}
