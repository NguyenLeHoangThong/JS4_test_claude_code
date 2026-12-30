import { useRouteError } from 'react-router-dom'

export default function ErrorPage() {
  const error = useRouteError()
  console.error(error)

  return (
    <main className="container">
      <h1>Đã có lỗi xảy ra</h1>
      <p>Vui lòng tải lại trang hoặc thử lại sau.</p>
      <a href="/">Về trang chủ</a>
    </main>
  )
}
