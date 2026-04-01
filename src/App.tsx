import { useState } from 'react'
import JwtTool from './components/JwtTool'
import Base64Tool from './components/Base64Tool'
import UrlTool from './components/UrlTool'
import TimestampTool from './components/TimestampTool'
import JsonTool from './components/JsonTool'

function App() {
  const [activeTool, setActiveTool] = useState('jwt')

  const tools = [
    { id: 'jwt', name: 'JWT 解析', desc: '解析和生成 JWT Token' },
    { id: 'base64', name: 'Base64', desc: 'Base64 编码和解码' },
    { id: 'url', name: 'URL 编码', desc: 'URL 编码和解码' },
    { id: 'timestamp', name: '时间戳', desc: '时间戳转换工具' },
    { id: 'json', name: 'JSON 格式化', desc: 'JSON 美化和压缩' },
  ]

  const renderTool = () => {
    switch (activeTool) {
      case 'jwt': return <JwtTool />
      case 'base64': return <Base64Tool />
      case 'url': return <UrlTool />
      case 'timestamp': return <TimestampTool />
      case 'json': return <JsonTool />
      default: return <JwtTool />
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">DevTools Kit</h1>
          <p className="text-gray-600 mt-1">开发者工具箱 - 免费在线工具集合</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="p-4 bg-gray-50 border-b">
                <h2 className="font-semibold text-gray-700">工具列表</h2>
              </div>
              <nav className="divide-y">
                {tools.map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => setActiveTool(tool.id)}
                    className={`w-full text-left px-4 py-3 transition-colors ${
                      activeTool === tool.id
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-500'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="font-medium">{tool.name}</div>
                    <div className="text-sm text-gray-500 mt-0.5">{tool.desc}</div>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-sm border p-6">
              {renderTool()}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <p className="text-center text-gray-500 text-sm">
            DevTools Kit - 免费在线开发者工具 © 2026
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
