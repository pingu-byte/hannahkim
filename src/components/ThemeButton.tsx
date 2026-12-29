import { useEffect, useState } from 'react'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'

export default function ThemeButton() {
  // Start with whatever the visitor chose last time.
  const [light, setLight] = useState(localStorage.getItem('theme') === 'light')

  // When the choice changes, update the page and remember it.
  useEffect(() => {
    document.documentElement.classList.toggle('light', light)
    localStorage.setItem('theme', light ? 'light' : 'dark')
  }, [light])

  return (
    <button className="theme-button" onClick={() => setLight(!light)} aria-label={light ? 'Switch to dark mode' : 'Switch to bright mode'}>
      {light ? <DarkModeIcon /> : <LightModeIcon />}
    </button>
  )
}