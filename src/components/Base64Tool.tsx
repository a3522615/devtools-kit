import { useState } from 'react'

export default function Base64Tool() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState<'encode' | 'decode'>('encode')
  const [error, setError] = useState('')

  const handleConvert = () => {
    try {
      if (mode === 'encode') {
        setOutput(btoa(unescape(encodeURIComponent(input))))
      } else {
        setOutput(decodeURIComponent(escape(atob(input))))
      }
      setError('')
    } catch (err) {
      setError(mode === 'decode' ? '无效的 Base64 字符串' : '编码失败')
      setOutput('')
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(output)
  }

  const handleClear = () => {
    setInput('')
    setOutput('')
    setError('')
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4">Base64 编解码</h2>
      <p className="text-gray-600 mb-6">文本与 Base64 格式相互转换，支持中文</p>

      <div className="space-y-4">
        <div className="flex gap-4">
          <button
            onClick={() => setMode('encode')}
            className={`px-4 py-2 rounded-lg font-medium ${
              mode === 'encode'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            编码 → Base64
          </button>
          <button
            onClick={() => setMode('decode')}
            className={`px-4 py-2 rounded-lg font-medium ${
              mode === 'decode'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            解码 ← Base64
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            输入
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === 'encode' ? '输入要编码的文本...' : '输入 Base64 字符串...'}
            className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleConvert}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
          >
            转换
          </button>
          <button
            onClick={handleClear}
            className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium"
          >
            清空
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {output && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">结果</label>
              <button
                onClick={handleCopy}
                className="text-sm text-blue-500 hover:text-blue-700"
              >
                复制
              </button>
            </div>
            <textarea
              value={output}
              readOnly
              className="w-full h-32 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 font-mono text-sm"
            />
          </div>
        )}
      </div>
    </div>
  )
}
