
import React, { useState, useEffect, useCallback, useMemo } from 'react';

const WORK_MINUTES = 25;
const BREAK_MINUTES = 5;

const PomodoroTimer: React.FC = () => {
    const [mode, setMode] = useState<'work' | 'break'>('work');
    const [timeLeft, setTimeLeft] = useState(WORK_MINUTES * 60);
    const [isActive, setIsActive] = useState(false);
    const [isMinimized, setIsMinimized] = useState(true);

    useEffect(() => {
        // Fix: Corrected the type for the interval ID to be compatible with browser environments.
        // `NodeJS.Timeout` is specific to Node.js, while `ReturnType<typeof setInterval>` works universally.
        let interval: ReturnType<typeof setInterval> | null = null;

        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(prevTime => prevTime - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg").play();
            if (mode === 'work') {
                setMode('break');
                setTimeLeft(BREAK_MINUTES * 60);
            } else {
                setMode('work');
                setTimeLeft(WORK_MINUTES * 60);
            }
            setIsActive(false);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isActive, timeLeft, mode]);

    const toggleTimer = useCallback(() => {
        setIsActive(prev => !prev);
    }, []);

    const resetTimer = useCallback(() => {
        setIsActive(false);
        setMode('work');
        setTimeLeft(WORK_MINUTES * 60);
    }, []);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    
    const totalDuration = (mode === 'work' ? WORK_MINUTES : BREAK_MINUTES) * 60;
    const progress = (totalDuration - timeLeft) / totalDuration;
    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference * (1 - progress);

    if (isMinimized) {
        return (
             <button onClick={() => setIsMinimized(false)} className="fixed bottom-5 right-5 w-16 h-16 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-transform transform hover:scale-110">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </button>
        )
    }

    return (
        <div className="fixed bottom-5 right-5 bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-80 p-6 transition-all duration-300">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-lg text-gray-800 dark:text-white">Pomodoro Timer</h3>
                    <p className={`text-sm font-semibold ${mode === 'work' ? 'text-blue-500' : 'text-green-500'}`}>
                        {mode === 'work' ? 'Time to Focus' : 'Time for a Break'}
                    </p>
                </div>
                <button onClick={() => setIsMinimized(true)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4" /></svg>
                </button>
            </div>

            <div className="relative my-6 flex justify-center items-center">
                <svg className="w-40 h-40 transform -rotate-90">
                    <circle cx="80" cy="80" r="45" strokeWidth="10" stroke="currentColor" className="text-gray-200 dark:text-gray-700" fill="transparent" />
                    <circle
                        cx="80"
                        cy="80"
                        r="45"
                        strokeWidth="10"
                        stroke="currentColor"
                        className={mode === 'work' ? 'text-blue-500' : 'text-green-500'}
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        style={{ transition: 'stroke-dashoffset 0.5s linear' }}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute text-4xl font-mono font-bold text-gray-800 dark:text-white">
                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </div>
            </div>

            <div className="flex justify-center space-x-4">
                <button onClick={toggleTimer} className={`w-24 px-4 py-2 rounded-lg font-semibold text-white transition-colors ${isActive ? 'bg-orange-500 hover:bg-orange-600' : 'bg-blue-600 hover:bg-blue-700'}`}>
                    {isActive ? 'Pause' : 'Start'}
                </button>
                <button onClick={resetTimer} className="w-24 px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
                    Reset
                </button>
            </div>
        </div>
    );
};

export default PomodoroTimer;
