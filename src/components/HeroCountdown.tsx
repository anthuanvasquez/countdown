import { useEffect, useState, useRef } from 'react';
import type { Activity } from '../types';
import { getRemainingTime, formatTime, type TimeRemaining } from '../utils/time';
import confetti from 'canvas-confetti';

interface HeroCountdownProps {
  activity: Activity;
  onDelete: (id: string) => void;
}

export function HeroCountdown({ activity, onDelete }: HeroCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() => 
    getRemainingTime(activity.targetDate)
  );
  
  // Keep track of whether we've already celebrated this specific event
  const hasCelebrated = useRef(false);

  useEffect(() => {
    // Initial check
    let remaining = getRemainingTime(activity.targetDate);
    setTimeLeft(remaining);

    // If it's ALREADY past on first load, we don't trigger confetti 
    // to avoid spamming the user when they refresh the page.
    if (remaining.isPast) {
       hasCelebrated.current = true;
       return;
    }

    const timer = setInterval(() => {
      remaining = getRemainingTime(activity.targetDate);
      setTimeLeft(remaining);

      if (remaining.isPast) {
        clearInterval(timer);
        
        // Trigger celebration only exactly when it hits zero
        if (!hasCelebrated.current) {
          triggerCelebration();
          hasCelebrated.current = true;
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [activity.targetDate]);

  const triggerCelebration = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);
  };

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
