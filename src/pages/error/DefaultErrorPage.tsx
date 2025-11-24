import { Result } from "antd"
import type { ResultStatusType } from "antd/es/result"

const DefaultErrorPage: React.FC<{ code?: ResultStatusType }> = (props) => {
  return (
    <Result
      status={props.code || 404}
      title={props.code || 404}
      subTitle="죄송합니다. 요청하신 페이지를 찾을 수 없습니다."
    />
  )
}

export default DefaultErrorPage
