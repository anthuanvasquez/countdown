import { useEffect, useState } from 'react';
import type { Activity } from '../types';
import { getRemainingTime, formatTime, type TimeRemaining } from '../utils/time';

interface HeroCountdownProps {
  activity: Activity;
  onDelete: (id: string) => void;
}

export function HeroCountdown({ activity, onDelete }: HeroCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() => 
    getRemainingTime(activity.targetDate)
  );

  useEffect(() => {
    // Initial check
    let remaining = getRemainingTime(activity.targetDate);
    setTimeLeft(remaining);

    if (remaining.isPast) return;

    const timer = setInterval(() => {
      remaining = getRemainingTime(activity.targetDate);
      setTimeLeft(remaining);

      if (remaining.isPast) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [activity.targetDate]);

  return (
    <div className="hero-countdown">
      <h2 className="hero-title">{activity.title}</h2>
      
      {timeLeft.isPast ? (
        <div className="hero-completed">
          ARRIVED
        </div>
      ) : (
        <div className="hero-timer">
          <div className="hero-time-unit">
            <span className="hero-time-value">{formatTime(timeLeft.days)}</span>
            <span className="hero-time-label">Days</span>
          </div>
          <div className="hero-time-unit">
            <span className="hero-time-value">{formatTime(timeLeft.hours)}</span>
            <span className="hero-time-label">Hours</span>
          </div>
          <div className="hero-time-unit">
            <span className="hero-time-value">{formatTime(timeLeft.minutes)}</span>
            <span className="hero-time-label">Minutes</span>
          </div>
          <div className="hero-time-unit">
            <span className="hero-time-value">{formatTime(timeLeft.seconds)}</span>
            <span className="hero-time-label">Seconds</span>
          </div>
        </div>
      )}

      <div className="activity-actions">
        <button 
          className="btn-ghost" 
          onClick={() => onDelete(activity.id)}
        >
          Remove Event
        </button>
      </div>
    </div>
  );
}
