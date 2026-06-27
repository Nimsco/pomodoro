import { useState, useEffect } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";

const App = () => {
  const initialTime = 1500;
  const [time, setTime] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);
  const [lap, setLap] = useState(0);
  const percentage = (time / initialTime) * 100;

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          setLap((prevLap) => prevLap + 1);
          setIsRunning(false);
          return initialTime;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white rounded-3xl border border-gray-200 p-10 flex flex-col items-center gap-8 w-fit">
        {/* Title */}
        <h1 className="text-xl font-semibold text-gray-700 tracking-wide">
          Pomodoro Timer
        </h1>

        {/* Timer Circle */}

        <div className="w-52 h-52 relative flex items-center justify-center">
          {/* The Circular Progress Bar */}
          <CircularProgressbar
            value={percentage}
            strokeWidth={6} // Thickness of the ring
            styles={buildStyles({
              // Colors matching your Tailwind palette
              pathColor: `#f87171`, // Red-400 (The active progress line)
              trailColor: `#fee2e2`, // Red-100 (The uncompleted background track)
              strokeLinecap: "round", // Makes the edges look rounded and soft
              pathTransitionDuration: 0.5, // Smooth animation when ticking down
            })}
          />

          {/* Absolute Centered Text Overlay */}
          <div className="absolute flex flex-col items-center justify-center gap-1">
            <span className="text-5xl font-bold text-red-500 tracking-tight">
              {`${Math.floor(time / 60)}:${(time % 60).toString().padStart(2, "0")}`}
            </span>
            <span className="text-xs text-gray-400 uppercase tracking-widest font-medium">
              Focus Time
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            className="px-6 py-2.5 bg-red-400 hover:bg-red-500 text-white text-sm font-medium rounded-xl cursor-pointer duration-200"
            onClick={() => setIsRunning(true)}
          >
            Start
          </button>
          <button
            className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-medium rounded-xl cursor-pointer duration-200"
            onClick={() => setIsRunning(false)}
          >
            Pause
          </button>
          <button
            className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-medium rounded-xl cursor-pointer duration-200"
            onClick={() => {
              setIsRunning(false);
              setTime(initialTime);
            }}
          >
            Reset
          </button>
          <button
            className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-medium rounded-xl cursor-pointer duration-200"
            onClick={()=>setLap(0)}
          >
            Reset Laps
          </button>
        </div>
        <h1 className="text-xl font-semibold text-gray-700 tracking-wide">
          Laps:  {lap}
        </h1>
      </div>
    </div>
  );
};

export default App;
