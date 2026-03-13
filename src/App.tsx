import { useState, useEffect } from 'react';
import type { Activity } from './types';
import { ActivityForm } from './components/ActivityForm';
import { HeroCountdown } from './components/HeroCountdown';

function App() {
  const [activities, setActivities] = useState<Activity[]>(() => {
    const saved = localStorage.getItem('countdown-activities');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse activities from localStorage');
        return [];
      }
    }
    return [];
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('countdown-activities', JSON.stringify(activities));
  }, [activities]);

  // Ensure index is valid when activities change
  useEffect(() => {
    if (activities.length > 0 && currentIndex >= activities.length) {
      setCurrentIndex(Math.max(0, activities.length - 1));
    }
  }, [activities, currentIndex]);

  const handleAddActivity = (newActivity: Omit<Activity, 'id'>) => {
    const activity: Activity = {
      ...newActivity,
      id: crypto.randomUUID()
    };
    
    setActivities(prev => {
      const updated = [...prev, activity];
      // Sort by closest date
      updated.sort((a, b) => 
        new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime()
      );
      
      // Find where the new item was placed to focus it
      const newIndex = updated.findIndex(a => a.id === activity.id);
      setCurrentIndex(newIndex);
      return updated;
    });
    
    setIsFormOpen(false);
  };

  const handleDeleteActivity = (id: string) => {
    setActivities(prev => prev.filter(activity => activity.id !== id));
  };

  const currentActivity = activities[currentIndex];

  const handlePrev = () => {
    setCurrentIndex(prev => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev < activities.length - 1 ? prev + 1 : prev));
  };

  return (
    <div className="app-container">
      <header className="top-bar">
        <div className="brand">Countdown</div>
      </header>

      {activities.length === 0 ? (
        <div className="empty-state">
          <h2 className="empty-title">No Upcoming Events</h2>
          <p>Time is passing. What are you waiting for?</p>
          <button 
            className="btn-submit" 
            style={{ width: 'auto', padding: '1rem 2rem', marginTop: '2rem' }}
            onClick={() => setIsFormOpen(true)}
          >
            Create Countdown
          </button>
        </div>
      ) : (
        <div className="linear-view">
          {activities.length > 1 && (
            <div className="slide-controls">
              <button 
                className="control-btn" 
                onClick={handlePrev} 
                disabled={currentIndex === 0}
                aria-label="Previous event"
              >
                &larr;
              </button>
              <button 
                className="control-btn" 
                onClick={handleNext} 
                disabled={currentIndex === activities.length - 1}
                aria-label="Next event"
              >
                &rarr;
              </button>
            </div>
          )}

          {currentActivity && (
            <HeroCountdown 
              key={currentActivity.id} // Forces remount/animation on change
              activity={currentActivity} 
              onDelete={handleDeleteActivity}
            />
          )}

          {activities.length > 1 && (
            <div className="pagination">
              {activities.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`dot ${idx === currentIndex ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                  style={{ cursor: 'pointer' }}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {activities.length > 0 && (
        <button 
          className="fab" 
          onClick={() => setIsFormOpen(true)}
          aria-label="Add new countdown"
        >
          +
        </button>
      )}

      {isFormOpen && (
        <ActivityForm 
          onAdd={handleAddActivity} 
          onClose={() => setIsFormOpen(false)} 
        />
      )}
    </div>
  );
}

export default App;
