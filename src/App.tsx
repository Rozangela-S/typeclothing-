import { useState } from "react"
import { Dashboard } from "./components/Dashboard"
import { SearchPage } from "./components/SearchPage"
import { CloudSun, Sun } from "lucide-react"


import type { ComponentType } from "react"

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
    icon: ComponentType
  }[]
}

type Screen = "search" | "results" | "loading" | "dashboard"

const screens: { label: string; value: Screen }[] = [
  { label: "Busca", value: "search" },
  { label: "Resultados", value: "results" },
  { label: "Load", value: "loading" },
  { label: "Dash", value: "dashboard" },
]

export default function App() {
  //variavel para saber qual tela prosseguir 
  const [screen, setScreen] = useState<Screen>("search")
  // variavel que seleciona a city
  const [weather, setWeather] =
  useState<WeatherData | null>(null)
  // varialvel do loading
  const [loading, setLoading] = useState(false)

  // Simula busca de dados do tempo (substituir por fetch real se quiser)
  function fetchWeatherForCity(
  city: string
): Promise<WeatherData> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        city,
        hour: "21:38",
        date: new Date(),
        temp: 28,
        max: 32,
        min: 26,

        details: {
          feelsLike: 26,
          rainChance: 0,
          wind: 8,
          humidity: 40,
          uv: 5,
        },

        forecast: [
          {
            day: "Amanhã",
            min: "26°C",
            max: "32°C",
            icon: CloudSun,
          },
          {
            day: "Quarta",
            min: "25°C",
            max: "31°C",
            icon: CloudSun,
          },
          {
            day: "Quinta",
            min: "24°C",
            max: "30°C",
            icon: Sun,
          },
          {
            day: "Sexta",
            min: "26°C",
            max: "33°C",
            icon: CloudSun,
          },
          {
            day: "Sábado",
            min: "27°C",
            max: "34°C",
            icon: Sun,
          },
        ],
      })
    }, 800)
  })
}

 async function handleRequestSearch(city: string) {
  setLoading(true)
  setScreen("loading")

  const data = await fetchWeatherForCity(city)

  setWeather(data)

  setLoading(false)
  setScreen("dashboard")
}

  return (
    <>
      <nav className="fixed left-1/2 top-4 z-50 flex -translate-x-1/2 gap-2 rounded-full border border-white/10 bg-white/10 p-2 backdrop-blur">
        {screens.map((item) => (
          <button
            key={item.value}
            onClick={() => setScreen(item.value)}
            className={`rounded-full px-4 py-2 text-xs font-medium transition ${
              screen === item.value
                ? "bg-white text-[#070714]"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {screen === "search" && <SearchPage onRequestSearch={handleRequestSearch} />}
      {screen === "results" && <SearchPage mode="results" onRequestSearch={handleRequestSearch} />}
      {screen === "loading" && <SearchPage mode="loading" onRequestSearch={handleRequestSearch} />}
        {screen === "dashboard" &&
          weather && (
            <Dashboard weather={weather} />
          )
        }
    </>
  )
}
