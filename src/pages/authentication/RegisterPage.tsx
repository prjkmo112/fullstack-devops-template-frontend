import { Button, Col, Form, Input, Row } from "antd"
import { PageRoutes } from "@/routes"
import { RRLink } from "@/components/CustomTypo"
import { userControllerApi } from "@/api"
import { useUIStore } from "@/stores/uiStore"
import { useMessageStore } from "@/stores/messageStore"
import { useNavigate } from "react-router"

interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const RegisterPage: React.FC = () => {
  const [form] = Form.useForm<RegisterFormValues>()
  const navigate = useNavigate()

  const { setLoading } = useUIStore()
  const { successMsg, errorMsg } = useMessageStore()

  const onFinish = async (values: RegisterFormValues) => {
    setLoading(true)

    try {
      const { data } = await userControllerApi.register({
        name: values.name,
        email: values.email,
        passwd: values.password
      })

      if (data.name && data.email) {
        successMsg("Registration successful!")
        navigate(PageRoutes.LOGIN)
      } else
        throw new Error(data?.toString() || "Registration failed")
    } catch (__) {
      errorMsg("Registration failed!")
    }

    setLoading(false)
  }

  return (
    <>
      <Form
        name="register-form"
        form={form}
        labelCol={{ span: 12 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600, margin: "30vh auto" }}
        onFinish={onFinish}
        autoComplete="off"
      >
        <Row>
          <Col span={18}>
            <Form.Item
              label="Name"
              name="name"
              rules={[{ required: true, min: 2, max: 50, message: 'Please input your name!' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, min: 6, max: 120, message: 'Please input your email!' }]}
            >
              <Input datatype="email" />
            </Form.Item>

            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, min: 6, max: 120, message: 'Please Input your password!' }]}
              style={{ marginTop: "2em" }}
            >
              <Input.Password />
            </Form.Item>

            <Form.Item
              label="Confirm Password"
              name="confirmPassword"
              rules={[
                { required: true, message: 'Please Input your password again!' },
                {
                  validator:
                    (__, value, cb) => {
                      if (value && value !== form.getFieldValue('password'))
                        cb('Passwords do not match!')
                      else
                        cb()
                    }
                }
              ]}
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
          <RRLink to={PageRoutes.LOGIN} target="_self">Login</RRLink> <br />
          <RRLink to={PageRoutes.FIND} target="_self">Find Account</RRLink>
        </div>
      </Form>
    </>
  )
}

export default RegisterPage
