import { Search } from "lucide-react"
import { Logo } from "./Logo"
import { Forecast } from "./Forecast"
import { WeatherCard } from "./WeatherCard"
import { WeatherDetails } from "./WeatherDetails"

export type WeatherData = {
  city: string
  hour: string
  date: Date
  temp: number
  max: number
  min: number
  details: {
    feelsLike: number
    rainChance: number
    wind: number
    humidity: number
    uv: number
  }
  forecast: {
    day: string
    min: string
    max: string
    icon: React.ComponentType
  }[]
}
interface DashboardProps {
  weather: WeatherData
}

export function Dashboard({ weather }: DashboardProps) {
  return (
    <main className="min-h-screen bg-page px-5 py-6 md:px-10 md:py-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Logo />

          <div className="relative w-full md:w-[360px]">
            <input
              className="h-11 w-full rounded-md border border-white/5 bg-[#171728] px-4 pr-10 text-sm text-white outline-none placeholder:text-[#66667A]"
              placeholder="Buscar local"
            />
            <Search className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8F8FA3]" />
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <WeatherCard
            city={weather.city}
            hour={weather.hour}
            date={weather.date}
            temp={weather.temp}
            max={weather.max}
            min={weather.min}
          />

          <div className="flex flex-col gap-6">
            <WeatherDetails details={weather.details} />

            <Forecast forecast={weather.forecast} />
          </div>
        </div>
      </div>
    </main>
  )
}