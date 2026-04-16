"use client"

import { useState } from "react"

export default function Page() {
  const [threes, setThrees] = useState(0)
  const [logList, setLogList] = useState<string[]>([])
  const [milestone, setMilestone] = useState("")
  const [showMilestone, setShowMilestone] = useState(false)

  const MILESTONES: Record<number, string> = {
    10: "10 threes! Heating up 🔥",
    50: "50 threes — splash zone 💦",
    100: "100 THREES. SKYFUCKER MODE ☄️",
    300: "300 threes — MVP season vibes 🏆",
    500: "500 threes — GOAT shooter 🐐",
  }

  const log = (msg: string) => {
    const now = new Date().toLocaleTimeString()
    setLogList(prev => [`${now} — ${msg}`, ...prev.slice(0, 29)])
  }

  const triggerMilestone = (text: string) => {
    setMilestone(text)
    setShowMilestone(true)
    setTimeout(() => setShowMilestone(false), 3000)
  }

  const highFiveSteph = () => {
    const newCount = threes + 1
    setThrees(newCount)
    log(`High-fived Steph → ${newCount} threes made 🏀`)

    if (MILESTONES[newCount]) {
      triggerMilestone(MILESTONES[newCount])
    }
  }

  const undoThree = () => {
    if (threes <= 0) {
      triggerMilestone("Can't go below zero! 🙅")
      return
    }
    const newCount = threes - 1
    setThrees(newCount)
    log(`Removed a three → ${newCount} total`)
  }

  const reset = () => {
    if (threes === 0) return
    log(`Reset from ${threes} to 0`)
    setThrees(0)
  }

  return (
    <div className="min-h-svh flex flex-col items-center justify-center p-6 text-white bg-gradient-to-br from-blue-900 via-blue-700 to-yellow-500">

      {/* Milestone Banner */}
      <div
        className={`fixed top-5 left-1/2 -translate-x-1/2 px-6 py-3 rounded-full font-bold text-blue-900 bg-yellow-400 shadow-xl transition-all duration-300 ${
          showMilestone ? "translate-y-0 opacity-100" : "-translate-y-20 opacity-0"
        }`}
      >
        🎉 {milestone}
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold text-center mb-2">
        🏀 Stephen Curry Fan Page
      </h1>
      <p className="text-blue-200 mb-8 text-sm text-center">
        High-five Steph to rack up threes 💦
      </p>

      {/* Steph "Avatar" */}
      <div
        onClick={highFiveSteph}
        className="text-7xl mb-4 cursor-pointer select-none hover:scale-110 active:scale-95 transition"
        title="High-five Steph"
      >
        ✋🏽🏀
      </div>

      {/* Counter */}
      <div className="bg-white/10 border border-white/20 rounded-2xl px-12 py-6 mb-8 backdrop-blur text-center">
        <div className="text-5xl font-extrabold text-yellow-300 drop-shadow-[0_0_20px_rgba(255,215,0,0.8)]">
          {threes}
        </div>
        <div className="text-xs text-blue-200 tracking-widest mt-1 uppercase">
          Threes Made
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 flex-wrap justify-center mb-6">
        <button
          onClick={highFiveSteph}
          className="px-6 py-3 rounded-xl font-bold bg-yellow-400 text-blue-900 shadow-lg hover:shadow-xl active:scale-95"
        >
          ✋ High-Five Steph
        </button>

        <button
          onClick={undoThree}
          className="px-6 py-3 rounded-xl font-bold bg-white/10 border border-white/20 hover:bg-white/20 active:scale-95"
        >
          − Undo Three
        </button>

        <button
          onClick={reset}
          className="px-6 py-3 rounded-xl font-bold bg-red-500/20 text-red-300 border border-red-300/30 hover:bg-red-500/30 active:scale-95"
        >
          Reset
        </button>
      </div>

      {/* Log */}
      <div className="w-full max-w-sm bg-white/5 border border-white/10 rounded-xl p-4 max-h-40 overflow-y-auto">
        <h3 className="text-xs tracking-widest text-blue-200 mb-2 uppercase">
          📋 Game Log
        </h3>

        {logList.map((entry, i) => (
          <div
            key={i}
            className="text-sm text-gray-200 py-1 border-b border-white/10 last:border-none"
          >
            {entry}
          </div>
        ))}
      </div>
    </div>
  )
}