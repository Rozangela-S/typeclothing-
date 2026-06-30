import { useState, type KeyboardEvent } from "react"
import { Logo } from "./Logo"
import { SearchInput } from "./SearchInput"

const cities = [
  { city: "Porto Alegre, RS - Brasil" },
  { city: "Porto Seguro, BA - Brasil" },
  { city: "Porto, Portugal" },
  { city: "Joao Pessoa" }
]

type SearchPageProps = {
  mode?: "default" | "results" | "loading"
  onRequestSearch?: (city: string) => void
}

export function SearchPage({ mode = "default", onRequestSearch }: SearchPageProps) {
  const isResults = mode === "results"
  const isLoading = mode === "loading"

  // estou pegando o valor do input
  const [valueInput, setValueInput] = useState('')

  //estou fazendo uma filtragem nos dados e retornando dinamicamente com o input digitado
  const filtered = cities.filter((item) => {
    return item.city.toLowerCase().includes(valueInput.toLowerCase())
  })

  // habilito para pesquisar quando der o 'enter' 
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (valueInput.trim()) onRequestSearch?.(valueInput)
    }
  }

  return (
    <main className="bg-lines flex min-h-screen items-center justify-center px-6 py-10">
      <section className="w-full max-w-[700px] -translate-y-10 text-center">
        <Logo />

        <div className="mt-16">
          <h1 className="text-xl font-bold text-white md:text-2xl">
            Boas vindas ao <span className="text-[#8EA7FF]">TypeWeather</span>
          </h1>
          <p className="mt-2 text-sm text-[#8F8FA3]">
            Escolha um local para ver a previsão do tempo
          </p>
        </div>

        <div className="relative mx-auto max-w-[520px]">
          <SearchInput
            value={isResults || isLoading ? "Porto Alegre, RS - Brasil" : ""}
            loading={isLoading}
            valueInput={valueInput}
            onChange={setValueInput}
            onKeyDown={handleKeyDown}
          />

          {isResults && (
            <div className="absolute left-0 right-0 top-[88px] z-10 overflow-hidden rounded-md border border-white/5 bg-[#3D3B58] text-left shadow-glow">
              {filtered.map((city) => (
                <button
                  key={city.city}
                  className="block w-full px-4 py-3 text-left text-sm text-white transition hover:bg-white/10"
                  onClick={() => onRequestSearch?.(city.city)}
                >
                  {city.city}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
