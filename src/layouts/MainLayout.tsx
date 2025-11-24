import { Outlet } from "react-router"

const MainLayout = () => {
  return (
    <>
      <div style={{ marginTop: "2rem" }}>
        <Outlet />
      </div>
    </>
  )
}

export default MainLayout