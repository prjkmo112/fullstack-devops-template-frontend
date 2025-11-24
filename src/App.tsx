import { useEffect } from 'react'
import type { ItemType, MenuItemType } from 'antd/es/menu/interface'
import { PageRoutes } from './routes'
import { HomeOutlined, InboxOutlined, MehOutlined, ProductOutlined, SnippetsOutlined } from '@ant-design/icons'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router'
import { ConfigProvider, Layout, Menu, message, Typography, theme, Spin } from 'antd'
import { useMessageStore } from './stores/messageStore'
import MainLayout from './layouts/MainLayout'
import DashboardPage from './pages/manage/DashboardPage'
import DefaultErrorPage from './pages/error/DefaultErrorPage'
import LoginPage from './pages/authentication/LoginPage'
import { useUIStore } from './stores/uiStore'
import HomePage from './pages/HomePage'
import { useUserStore } from './stores/user'
import RegisterPage from './pages/authentication/RegisterPage'
import DoSomethingPage from './pages/workspace/DoSomethingPage'

const MenuItems: ItemType<MenuItemType & { key: keyof typeof PageRoutes }>[] = [
  {
    key: "HOME",
    label: "홈",
    icon: <HomeOutlined />,
  },
  {
    key: "MANAGE",
    label: "관리",
    icon: <SnippetsOutlined />,
    children: [
      {
        key: "DASHBOARD",
        label: "대시보드",
        icon: <ProductOutlined />,
      },
    ]
  },
  {
    key: "WORKSPACE",
    label: "작업공간",
    icon: <InboxOutlined />,
    children: [
      {
        key: "DO_SOMETHING",
        label: "do something",
        icon: <MehOutlined />,
      }
    ]
  }
]

const App: React.FC = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const { loading, sidebarCollapsed, toggleSidebar } = useUIStore()
  const { setMessageApi } = useMessageStore()
  const { user } = useUserStore()

  const [ messageApi, contextHolder ] = message.useMessage()

  const {
    token: { colorBgContainer },
  } = theme.useToken()

  useEffect(() => {
    setMessageApi(messageApi)
  }, [messageApi, setMessageApi])

  return (
    <ConfigProvider
      theme={{
        components: {
          Layout: {
            headerBg: colorBgContainer,
          },
          Typography: {
            colorTextHeading: "#fff"
          }
        }
      }}
    >
      {contextHolder}
      {!user ? (
        <Routes>
          <Route path={PageRoutes.LOGIN} element={<LoginPage />} />
          <Route path={PageRoutes.REGISTER} element={<RegisterPage />} />
          <Route path="*" element={<Navigate to={PageRoutes.LOGIN} state={{ from: pathname }} />} />
        </Routes>
      ) : (
        <Layout style={{ minHeight: '100vh', minWidth: '100vw', overflow: "auto" }}>
          <Layout.Sider theme="dark" collapsible collapsed={sidebarCollapsed} onCollapse={toggleSidebar}>
            <Typography.Title level={3} style={{ marginLeft: "1rem", padding: "1rem" }}>
              {sidebarCollapsed ? null : window.APP_CONFIG.MAIN_TITLE}
            </Typography.Title>

            <Menu
              theme="dark"
              mode="inline"
              defaultSelectedKeys={['1']}
              items={MenuItems}
              onClick={(info) => {
                navigate(PageRoutes[info.key as keyof typeof PageRoutes])
              }}
            />
          </Layout.Sider>

          <Layout>
            <Layout.Content style={{ margin: "2rem" }}>
              <Routes>
                <Route element={<MainLayout />}>
                  <Route path="/" element={<HomePage />} />

                  {/* Manage */}
                  <Route path={PageRoutes.DASHBOARD} element={<DashboardPage />} />

                  {/* Workspace */}
                  <Route path={PageRoutes.DO_SOMETHING} element={<DoSomethingPage />} />
                </Route>

                <Route path="*" element={<DefaultErrorPage />} />
              </Routes>
            </Layout.Content>
          </Layout>
        </Layout>
      )}

      <Spin spinning={loading} tip="Loading..." size="large" fullscreen />
    </ConfigProvider>
  )
}

export default App
