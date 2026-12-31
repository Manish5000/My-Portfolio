import { useEffect, useState } from 'react'

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

function read() {
  const label = clock.format(new Date())
  const [hour, minute] = label.split(':').map(Number)
  return { label, hours: hour + minute / 60 }
}

/** Current time in Jodhpur, as an "HH:MM" label and as decimal hours. */
export function useJodhpurTime() {
  const [time, setTime] = useState(read)

  useEffect(() => {
    const timer = setInterval(() => setTime(read()), 15_000)
    return () => clearInterval(timer)
  }, [])

  return time
}
