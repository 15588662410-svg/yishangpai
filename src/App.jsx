import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="app">
      <h1>yishangpai</h1>
      <p>网站已通过 GitHub Actions 自动构建并部署到 GitHub Pages。</p>
      <button onClick={() => setCount((c) => c + 1)}>点击次数：{count}</button>
    </main>
  )
}
