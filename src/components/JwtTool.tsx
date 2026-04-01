import { useState } from 'react'

interface JwtPayload {
  [key: string]: unknown
}

export default function JwtTool() {
  const [token, setToken] = useState('')
  const [header, setHeader] = useState<JwtPayload | null>(null)
  const [payload, setPayload] = useState<JwtPayload | null>(null)
  const [error, setError] = useState('')

  const decodeJwt = (jwt: string) => {
    try {
      const parts = jwt.split('.')
      if (parts.length !== 3) {
        throw new Error('Invalid JWT format')
      }

      const decodeBase64 = (str: string) => {
        const base64 = str.replace(/-/g, '+').replace(/_/g, '/')
        const json = atob(base64)
        return JSON.parse(json)
      }

      const headerData = decodeBase64(parts[0])
      const payloadData = decodeBase64(parts[1])

      setHeader(headerData)
      setPayload(payloadData)
      setError('')
    } catch (err) {
      setError('无效的 JWT Token')
      setHeader(null)
      setPayload(null)
    }
  }

  const handleInputChange = (value: string) => {
    setToken(value)
    if (value.trim()) {
      decodeJwt(value.trim())
    } else {
      setHeader(null)
      setPayload(null)
      setError('')
    }
  }

  const formatJson = (obj: JwtPayload) => JSON.stringify(obj, null, 2)

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4">JWT 解析工具</h2>
      <p className="text-gray-600 mb-6">输入 JWT Token，自动解析 Header 和 Payload</p>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            JWT Token
          </label>
          <textarea
            value={token}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
            className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
          />
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {(header || payload) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {header && (
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-700 mb-2">Header</h3>
                <pre className="text-sm font-mono text-gray-800 overflow-x-auto">
                  {formatJson(header)}
                </pre>
              </div>
            )}
            {payload && (
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-700 mb-2">Payload</h3>
                <pre className="text-sm font-mono text-gray-800 overflow-x-auto">
                  {formatJson(payload)}
                </pre>
              </div>
            )}
          </div>
        )}

        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">示例 Token</h3>
          <p className="text-sm text-blue-700 mb-2">点击复制测试：</p>
          <code 
            className="block text-xs font-mono bg-white p-2 rounded border cursor-pointer hover:bg-gray-50"
            onClick={() => handleInputChange('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c')}
          >
            eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
          </code>
        </div>
      </div>
    </div>
  )
}
