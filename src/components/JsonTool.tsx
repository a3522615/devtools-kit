import { useState } from 'react'

export default function JsonTool() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [mode, setMode] = useState<'format' | 'compress'>('format')

  const handleFormat = () => {
    try {
      const parsed = JSON.parse(input)
      if (mode === 'format') {
        setOutput(JSON.stringify(parsed, null, 2))
      } else {
        setOutput(JSON.stringify(parsed))
      }
      setError('')
    } catch (err) {
      setError('无效的 JSON 格式')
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

  const sampleJson = `{
  "name": "DevTools Kit",
  "version": "1.0.0",
  "tools": ["JWT", "Base64", "URL", "JSON"]
}`

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4">JSON 格式化</h2>
      <p className="text-gray-600 mb-6">JSON 美化、压缩和验证工具</p>

      <div className="space-y-4">
        <div className="flex gap-4">
          <button
            onClick={() => setMode('format')}
            className={`px-4 py-2 rounded-lg font-medium ${
              mode === 'format'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            美化
          </button>
          <button
            onClick={() => setMode('compress')}
            className={`px-4 py-2 rounded-lg font-medium ${
              mode === 'compress'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            压缩
          </button>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              JSON 输入
            </label>
            <button
              onClick={() => setInput(sampleJson)}
              className="text-sm text-blue-500 hover:text-blue-700"
            >
              加载示例
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='{"key": "value", "array": [1, 2, 3]}'
            className="w-full h-40 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleFormat}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
          >
            {mode === 'format' ? '格式化' : '压缩'}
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
              className="w-full h-40 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 font-mono text-sm"
            />
          </div>
        )}
      </div>
    </div>
  )
}
