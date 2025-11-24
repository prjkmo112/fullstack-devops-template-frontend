import { useEffect } from "react"
import { authenticationControllerApi, userApi, userControllerApi } from "@/api"
import { useUserStore } from "@/stores/user"
import { Button, Col, Form, Input, Row } from "antd"
import { useMessageStore } from "@/stores/messageStore"
import { useUIStore } from "@/stores/uiStore"
import { useNavigate, useParams } from "react-router"
import { PageRoutes } from "@/routes"
import { RRLink } from "@/components/CustomTypo"

const LoginPage: React.FC = () => {
  const navigate = useNavigate()
  const { from } = useParams<{ from: string }>()

  const { setUser } = useUserStore()
  const { errorMsg } = useMessageStore()
  const { setLoading } = useUIStore()

  const onFinish = async (values: { email: string; password: string }) => {
    setLoading(true)
    try {
      // await userControllerApi.login({ email: values.email, passwd: values.password })
      await userApi.login(values.email, values.password)
      await checkUser()
    } catch (error) {
      errorMsg("Login failed!")
    }
    setLoading(false)
  }

  const checkUser = async () => {
    try {
      const { data } = await authenticationControllerApi.check()
      if (data && data.isLoginned) {
        setUser(data)
        navigate(from || PageRoutes.HOME)
      }
    } catch (error) {
      console.error("Check user failed:", error)
    }
  }

  useEffect(() => {
    checkUser()
  }, [])

  return (
    <>
      <Form
        name="login-form"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 500, margin: "30vh auto" }}
        onFinish={onFinish}
        autoComplete="off"
      >
        <Row>
          <Col span={18}>
            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, message: 'Please input your email!' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: 'Please Input your password!' }]}
              style={{ marginTop: "2em" }}
            >
              <Input.Password />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item wrapperCol={{ offset: 8, span: 16, }}>
              <Button type="primary" htmlType="submit" style={{ width: "8em", height: "7em" }}>Submit</Button>
            </Form.Item>
          </Col>
        </Row>

        <div style={{ textAlign: "center", marginTop: "4em" }}>
          <RRLink to={PageRoutes.REGISTER} target="_self">Sign Up</RRLink> <br />
          <RRLink to={PageRoutes.FIND} target="_self">Find Account</RRLink>
        </div>
      </Form>
    </>
  )
}

export default LoginPage
