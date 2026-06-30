import { useState } from "react"
import { Dashboard } from "./components/Dashboard"
import { SearchPage } from "./components/SearchPage"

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
  const [selectedCity, setSelectedCity] = useState<string | null>(null)
  // varialvel do loading
  const [loading, setLoading] = useState(false)

  // Simula busca de dados do tempo (substituir por fetch real se quiser)
  function fetchWeatherForCity(city: string) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ city, temp: 28, max: 32, min: 26 })
      }, 800)
    })
  }

  async function handleRequestSearch(city: string) {
    setLoading(true)
    setScreen("loading")

    // busca simulada
    await fetchWeatherForCity(city)
    setSelectedCity(city)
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
      {screen === "dashboard" && <Dashboard city={selectedCity ?? undefined} />}
    </>
  )
}
