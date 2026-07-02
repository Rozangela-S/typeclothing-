import {
  CloudRain,
  Droplets,
  Sun,
  Thermometer,
  Wind,
} from "lucide-react"

interface WeatherDetailsProps {
  details: {
    feelsLike: number
    rainChance: number
    wind: number
    humidity: number
    uv: number
  }
}

export function WeatherDetails({
  details,
}: WeatherDetailsProps) {
  const items = [
    {
      label: "Sensação térmica",
      value: `${details.feelsLike}°`,
      icon: Thermometer,
    },
    {
      label: "Probabilidade de chuva",
      value: `${details.rainChance}%`,
      icon: CloudRain,
    },
    {
      label: "Velocidade do vento",
      value: `${details.wind} km/h`,
      icon: Wind,
    },
    {
      label: "Umidade do ar",
      value: `${details.humidity}%`,
      icon: Droplets,
    },
    {
      label: "Índice UV",
      value: details.uv,
      icon: Sun,
    },
  ]

  return (
    <section className="rounded-xl bg-[#10101D] p-5 md:p-6">
      <h2 className="mb-4 text-sm font-semibold text-[#8F8FA3]">
        Detalhes do clima hoje
      </h2>

      <div className="divide-y divide-white/5">
        {items.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.label}
              className="flex items-center justify-between py-3"
            >
              <div className="flex items-center gap-3 text-sm text-[#8F8FA3]">
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </div>

              <strong className="text-sm text-white">
                {item.value}
              </strong>
            </div>
          )
        })}
      </div>
    </section>
  )
}