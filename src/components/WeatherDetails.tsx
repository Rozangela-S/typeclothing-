import { CloudRain, Droplets, Sun, Thermometer, Wind } from "lucide-react"

const details = [
  { label: "Sensação térmica", value: "26°", icon: Thermometer },
  { label: "Probabilidade de chuva", value: "0%", icon: CloudRain },
  { label: "Velocidade do vento", value: "8 km/h", icon: Wind },
  { label: "Umidade do ar", value: "40%", icon: Droplets },
  { label: "Índice UV", value: "5", icon: Sun },
]

export function WeatherDetails() {
  return (
    <section className="rounded-xl bg-[#10101D] p-5 md:p-6">
      <h2 className="mb-4 text-sm font-semibold text-[#8F8FA3]">Detalhes do clima hoje</h2>

      <div className="divide-y divide-white/5">
        {details.map((item) => {
          const Icon = item.icon

          return (
            <div key={item.label} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
              <div className="flex items-center gap-3 text-sm text-[#8F8FA3]">
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </div>
              <strong className="text-sm text-white">{item.value}</strong>
            </div>
          )
        })}
      </div>
    </section>
  )
}
