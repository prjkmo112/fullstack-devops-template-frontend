import { useUIStore } from "@/stores/uiStore"
import { useIsFetching } from "@tanstack/react-query"
import { useEffect } from "react"


export default function GlobalHooks() {
  const { setLoading } = useUIStore()

  // fetching 상태 감지 -> loading 처리
  const fetching = useIsFetching()
  useEffect(() => {
    setLoading(fetching > 0)
  }, [fetching, setLoading])

  return null
}
