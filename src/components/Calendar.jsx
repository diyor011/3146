
import React, { useState } from 'react'

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())

  const months = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'
  ]

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDay = new Date(year, month, 1).getDay()
  const lastDate = new Date(year, month + 1, 0).getDate()

  const startDay = firstDay === 0 ? 6 : firstDay - 1

  const changeMonth = (direction) => {
    setCurrentDate(
      new Date(year, month + direction, 1)
    )
  }

  const isToday = (day) => {
    const today = new Date()

    return (
      today.getDate() === day &&
      today.getMonth() === month &&
      today.getFullYear() === year
    )
  }

  const isSelected = (day) => {
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === month &&
      selectedDate.getFullYear() === year
    )
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E8E4DA]">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">

        <div>
          <h2 className="text-2xl font-bold text-[#263D32]">
            My Calendar
          </h2>

          <p className="text-sm text-gray-400 mt-1">
            Plan your days and stay organized
          </p>
        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={() => changeMonth(-1)}
            className="btn btn-sm btn-ghost"
          >
            ❮
          </button>

          <h3 className="font-semibold text-[#263D32]">
            {months[month]} {year}
          </h3>

          <button
            onClick={() => changeMonth(1)}
            className="btn btn-sm btn-ghost"
          >
            ❯
          </button>

        </div>
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 gap-2">

        {days.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-semibold text-gray-400 py-3"
          >
            {day}
          </div>
        ))}

        {/* Empty spaces */}
        {Array.from({ length: startDay }).map((_, index) => (
          <div key={`empty-${index}`}></div>
        ))}

        {/* Calendar dates */}
        {Array.from({ length: lastDate }).map((_, index) => {
          const day = index + 1

          return (
            <button
              key={day}
              onClick={() => {
                setSelectedDate(new Date(year, month, day))
              }}
              className={`
                h-12 rounded-xl text-sm font-medium transition
                ${isToday(day)
                  ? 'bg-[#263D32] text-white'
                  : 'text-[#263D32] hover:bg-[#EEE9DF]'
                }
                ${isSelected(day) && !isToday(day)
                  ? 'bg-[#DCE8DE] ring-2 ring-[#263D32]'
                  : ''
                }
              `}
            >
              {day}
            </button>
          )
        })}

      </div>

      {/* Selected date */}
      <div className="mt-6 p-4 rounded-xl bg-[#F8F6F0]">

        <p className="text-sm text-gray-500">
          Selected date
        </p>

        <h3 className="text-lg font-bold text-[#263D32] mt-1">
          {selectedDate.toLocaleDateString('en-US', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          })}
        </h3>

      </div>

    </div>
  )
}

export default Calendar
