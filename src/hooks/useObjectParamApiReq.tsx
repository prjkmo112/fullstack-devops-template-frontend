import type { Override } from "@tanstack/react-query"
import { useCommonApiReq, type Ctx, type UseCommonApiReqOptions } from "./useCommonApiReq"
import type { AxiosResponse } from "axios"

type ParamsType = { [key: string]: any } | undefined
type ApiFn<P extends ParamsType, T> = (params: P | undefined, ctx?: Ctx) => Promise<AxiosResponse<T>>

type UseObjectParamApiReqOptions<P extends ParamsType, T, U = T> = Override<
  UseCommonApiReqOptions<T, U>,
  {
    params: P
    fn: ApiFn<P, T>
  }
>

function useObjectParamApiReq<P extends ParamsType, T, U = T>({
  key,
  params,
  fn,
  enabled     = true,
  staleTime   = 500,
  select,
  retry       = 2,
}: UseObjectParamApiReqOptions<P, T, U>) {
  return useCommonApiReq<T, U>({
    key,
    params: params ?? null,
    fn: (ctx) => fn(params, ctx),
    enabled,
    staleTime,
    select,
    retry,
  })
}

export type { UseObjectParamApiReqOptions, ApiFn }
export { useObjectParamApiReq }