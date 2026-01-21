import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export function MiniCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const today = new Date();

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const isToday = (day: number) => {
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return (
      day === selectedDate.getDate() &&
      month === selectedDate.getMonth() &&
      year === selectedDate.getFullYear()
    );
  };

  const handleDayClick = (day: number, isCurrentMonth: boolean) => {
    if (isCurrentMonth) {
      const newDate = new Date(year, month, day);
      setSelectedDate(newDate);
      setModalOpen(true);
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const days = [];
  
  // Previous month days
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    days.push({
      day: daysInPrevMonth - i,
      isCurrentMonth: false,
    });
  }

  // Current month days
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({
      day: i,
      isCurrentMonth: true,
    });
  }

  // Next month days
  const remainingDays = 42 - days.length;
  for (let i = 1; i <= remainingDays; i++) {
    days.push({
      day: i,
      isCurrentMonth: false,
    });
  }

  return (
    <>
      <div className="bg-card rounded-xl p-4 border border-border">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={prevMonth}
            className="p-1 rounded hover:bg-muted transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <h3 className="font-semibold text-sm">
            {MONTHS[month]} {year}
          </h3>
          <button
            onClick={nextMonth}
            className="p-1 rounded hover:bg-muted transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Days of week */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAYS.map((day) => (
            <div
              key={day}
              className="text-center text-xs font-medium text-muted-foreground py-1"
            >
              {day.charAt(0)}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((item, index) => (
            <button
              key={index}
              onClick={() => handleDayClick(item.day, item.isCurrentMonth)}
              className={cn(
                "aspect-square flex items-center justify-center text-xs rounded-full transition-colors",
                item.isCurrentMonth
                  ? "text-foreground hover:bg-muted cursor-pointer"
                  : "text-muted-foreground/50 cursor-default",
                item.isCurrentMonth && isToday(item.day) && !isSelected(item.day) &&
                  "bg-primary text-primary-foreground hover:bg-primary/90",
                item.isCurrentMonth && isSelected(item.day) &&
                  "ring-2 ring-primary ring-offset-2 ring-offset-background"
              )}
            >
              {item.day}
            </button>
          ))}
        </div>

        {/* Selected date display */}
        {selectedDate && (
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground">Selected:</p>
            <p className="text-sm font-medium text-primary">
              {formatDate(selectedDate)}
            </p>
          </div>
        )}
      </div>

      {/* Date Details Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl">
              📅 Date Selected
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {selectedDate && (
              <>
                <div className="text-center p-6 bg-muted rounded-lg">
                  <p className="text-4xl font-bold text-primary mb-2">
                    {selectedDate.getDate()}
                  </p>
                  <p className="text-lg font-medium">
                    {MONTHS[selectedDate.getMonth()]} {selectedDate.getFullYear()}
                  </p>
                  <p className="text-muted-foreground">
                    {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][selectedDate.getDay()]}
                  </p>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                  {isToday(selectedDate.getDate()) && 
                   month === selectedDate.getMonth() && 
                   year === selectedDate.getFullYear() ? (
                    <span className="text-primary font-medium">Today</span>
                  ) : (
                    <span>
                      {selectedDate > today ? 'In the future' : 'In the past'}
                    </span>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                setSelectedDate(null);
                setModalOpen(false);
              }}
            >
              Clear Selection
            </Button>
            <Button
              className="flex-1"
              onClick={() => setModalOpen(false)}
            >
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
