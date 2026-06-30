import { CloudSun, Sun } from "lucide-react"

const forecast = [
  { day: "Amanhã", min: "32°C", max: "26°C", icon: CloudSun },
  { day: "Quarta-feira", min: "32°C", max: "26°C", icon: CloudSun },
  { day: "Quinta-feira", min: "32°C", max: "26°C", icon: CloudSun },
  { day: "Sexta-feira", min: "32°C", max: "26°C", icon: CloudSun },
  { day: "Sábado", min: "32°C", max: "26°C", icon: Sun },
]

export function Forecast() {
  return (
    <section className="rounded-xl bg-[#10101D] p-5 md:p-6">
      <h2 className="mb-5 text-sm font-semibold text-[#8F8FA3]">Previsão para 5 dias</h2>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
        {forecast.map((item) => {
          const Icon = item.icon

          return (
            <div key={item.day} className="flex flex-col items-center text-center">
              <span className="text-xs text-[#8F8FA3]">{item.day}</span>
              <Icon className="my-3 h-8 w-8 text-yellow-200" />
              <strong className="text-xs text-white">{item.max}</strong>
              <span className="text-xs text-[#8F8FA3]">{item.min}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
