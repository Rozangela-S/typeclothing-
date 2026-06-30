import { CloudSun } from "lucide-react"

export function Logo() {
  return (
    <div className="flex items-center justify-center gap-2 text-sm font-semibold">
      <CloudSun className="h-5 w-5 text-[#8EA7FF]" />
      <span>Type<span className="text-[#8EA7FF]">Weather</span></span>
    </div>
  )
}
