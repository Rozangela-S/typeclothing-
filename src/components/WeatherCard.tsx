import { CloudMoon, MapPin } from "lucide-react"

interface WeatherCardProps {
  city: string
  hour: string
  date: Date
  temp: number
  max: number
  min: number
}

export function WeatherCard({
  city,
  hour,
  date,
  temp,
  max,
  min,
}: WeatherCardProps) {
  return (
    <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#3C2EA0] to-[#20185F] p-5 shadow-glow md:p-6">
      <div className="absolute -left-8 top-16 h-24 w-24 rounded-full bg-white/5" />
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/5" />

      <div className="relative z-10 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <MapPin className="h-4 w-4" />
            {city}          
          </div>
          <p className="mt-1 text-xs text-white/70">{date.toLocaleDateString("pt-BR")}</p>
        </div>
        <span className="text-xs text-white/80">{hour}</span>
      </div>

      <div className="relative z-10 mt-24 flex items-end justify-between md:mt-28">
        <div>
          <strong className="text-5xl font-bold md:text-6xl">{temp}°C</strong>
          <p className="mt-2 text-xs text-white/80">  {max}°C / {min}°C Poucas nuvens</p>
        </div>

        <CloudMoon className="h-20 w-20 text-yellow-100 drop-shadow-lg" />
      </div>
    </section>
  )
}
