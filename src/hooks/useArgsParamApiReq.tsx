import type { AxiosResponse } from "axios"
import { useCommonApiReq, type Ctx, type UseCommonApiReqOptions } from "./useCommonApiReq"
import type { Override } from "@tanstack/react-query"

type ParamsType = unknown[]
type TotalParamsType<P extends ParamsType> = [...P, Ctx?]
type ApiFn<P extends ParamsType, T> = (...params: TotalParamsType<P>) => Promise<AxiosResponse<T>>

type UseArgsParamApiReqOptions<P extends ParamsType, T, U = T> = Override<
  UseCommonApiReqOptions<T, U>,
  {
    params: readonly [...P]
    fn: ApiFn<P, T>
  }
>

function useArgsParamApiReq<P extends ParamsType, T, U = T>({
  key,
  params,
  fn,
  enabled     = true,
  staleTime   = 500,
  select,
  retry       = 2,
}: UseArgsParamApiReqOptions<P, T, U>) {
  return useCommonApiReq<T, U>({
    key,
    params: params ?? [],
    fn: (ctx) => fn(...([
      ...(params ?? []),
      ctx
    ] as TotalParamsType<P>)),
    enabled,
    staleTime,
    select,
    retry,
  })
}

export type { UseArgsParamApiReqOptions, ApiFn }
export { useArgsParamApiReq }