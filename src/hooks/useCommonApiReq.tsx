import { useQuery, type QueryKey } from '@tanstack/react-query'
import type { AxiosResponse } from 'axios'
import { useMessageStore } from '@stores/messageStore'
import { useNavigate } from 'react-router'
import { PageRoutes } from '@/routes'

type Ctx = { signal?: AbortSignal }
type ApiFn<T> = (ctx?: Ctx) => Promise<AxiosResponse<T>>

type UseCommonApiReqOptions<T, U = T> = {
  key:        QueryKey
  params?:    unknown
  fn:         ApiFn<T>
  enabled?:   boolean
  staleTime?: number
  select?:    (data: T) => U
  retry?:     number
}

function useCommonApiReq<T, U = T>({
  key,
  params,
  fn,
  enabled     = true,
  staleTime   = 500,
  select,
  retry       = 2,
}: UseCommonApiReqOptions<T, U>) {
  const { errorMsg } = useMessageStore()
  const navigate = useNavigate()

  return useQuery<T, Error, U>({
    queryKey: [
      ...(Array.isArray(key) ? key : [key]),
      params
    ],
    queryFn: async ({ signal }) => {
      const { status, data } = await fn({ signal })
      if (status >= 300 || status < 200)
        throw new Error('API request failed')

      return data
    },
    enabled,
    staleTime,
    select,
    retry,
    throwOnError(error) {
      errorMsg((error as Error).message)
      navigate(PageRoutes.ERROR, { replace: true })
      return false
    },
  })
}

export type { UseCommonApiReqOptions, Ctx }
export { useCommonApiReq }