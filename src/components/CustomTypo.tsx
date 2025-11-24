import { Typography } from "antd"
import type React from "react"
import { Link } from "react-router"

export const RRLink = (params: React.ComponentProps<typeof Link>) => {
  return (
    <Link
      target="_self"
      style={{
        fontSize: "0.8rem",
        fontWeight: 200,
        textDecorationLine: "underline",
        textDecorationStyle: "solid",
        textDecorationThickness: ".5px"
      }}
      { ...params }
    >
      { params.children }
    </Link>
  )
}

export const TPLink = (params: React.ComponentProps<typeof Typography.Link>) => {
  return (
    <Typography.Link
      style={{
        fontSize: "0.8rem",
        fontWeight: 200,
        textDecorationLine: "underline",
        textDecorationStyle: "solid",
        textDecorationThickness: ".5px"
      }}
      { ...params }
    >
      { params.children }
    </Typography.Link>
  )
}
