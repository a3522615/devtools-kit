import { useState, useEffect } from 'react'

export default function TimestampTool() {
  const [timestamp, setTimestamp] = useState('')
  const [dateTime, setDateTime] = useState('')
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const timestampToDate = (ts: string) => {
    const num = parseInt(ts)
    if (isNaN(num)) return ''
    // 判断是秒还是毫秒
    const ms = ts.length <= 10 ? num * 1000 : num
    return new Date(ms).toLocaleString('zh-CN')
  }

  const dateToTimestamp = (dt: string) => {
    const date = new Date(dt)
    if (isNaN(date.getTime())) return ''
    return Math.floor(date.getTime() / 1000).toString()
  }

  const handleTimestampChange = (value: string) => {
    setTimestamp(value)
    if (value) {
      setDateTime(timestampToDate(value))
    } else {
      setDateTime('')
    }
  }

  const handleDateTimeChange = (value: string) => {
    setDateTime(value)
    if (value) {
      setTimestamp(dateToTimestamp(value))
    } else {
      setTimestamp('')
    }
  }

  const setCurrentTime = () => {
    const current = Math.floor(Date.now() / 1000).toString()
    handleTimestampChange(current)
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4">时间戳转换</h2>
      <p className="text-gray-600 mb-6">Unix 时间戳与日期时间相互转换</p>

      <div className="space-y-6">
        {/* 当前时间显示 */}
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="text-sm text-blue-700 mb-1">当前时间</div>
          <div className="text-lg font-mono text-blue-900">
            {now.toLocaleString('zh-CN')} | {Math.floor(now.getTime() / 1000)}
          </div>
        </div>

        {/* 时间戳输入 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              Unix 时间戳（秒或毫秒）
            </label>
            <button
              onClick={setCurrentTime}
              className="text-sm text-blue-500 hover:text-blue-700"
            >
              使用当前时间
            </button>
          </div>
          <input
            type="text"
            value={timestamp}
            onChange={(e) => handleTimestampChange(e.target.value)}
            placeholder="1711958400"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono"
          />
        </div>

        {/* 日期时间输入 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            日期时间
          </label>
          <input
            type="datetime-local"
            value={dateTime}
            onChange={(e) => handleDateTimeChange(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* 结果展示 */}
        {(timestamp || dateTime) && (
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">时间戳（秒）:</span>
              <span className="font-mono">{timestamp}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">时间戳（毫秒）:</span>
              <span className="font-mono">{timestamp ? parseInt(timestamp) * 1000 : ''}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">日期时间:</span>
              <span className="font-mono">{dateTime}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
