import { Loader2, Search } from "lucide-react"
import type { KeyboardEvent } from "react"

type SearchInputProps = {
  value?: string
  loading?: boolean
  valueInput: string
  onChange: (value: string) => void
  onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void
}

export function SearchInput({ value = "", loading = false, valueInput, onChange, onKeyDown }: SearchInputProps) {
  return (
    <div className="relative mx-auto mt-8 w-full max-w-[520px]">
      <input
        className="h-12 w-full rounded-md border border-white/5 bg-[#171728] px-4 pr-12 text-sm text-white outline-none placeholder:text-[#66667A] focus:border-[#8EA7FF]/50"
        placeholder="Buscar local"
        defaultValue={value}
        value={valueInput}
        onChange={(e) => {
          const value = e.target.value
          onChange(value)
        }}
        onKeyDown={onKeyDown}
      />

      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8F8FA3]">
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
      </div>
    </div>
  )
}
