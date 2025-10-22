import { useState, useEffect } from "react";
import { Clock } from "lucide-react";

interface CountdownTimerProps {
  targetDate: Date;
  onExpire?: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownTimer({ targetDate, onExpire }: CountdownTimerProps) {
  const calculateTimeLeft = (): TimeLeft | null => {
    const difference = +targetDate - +new Date();
    
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    
    return null;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      setTimeLeft(newTimeLeft);
      
      if (!newTimeLeft && onExpire) {
        onExpire();
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, onExpire]);

  if (!timeLeft) {
    return (
      <div className="text-center py-4">
        <p className="text-destructive font-semibold">Oferta Encerrada!</p>
      </div>
    );
  }

  const timeUnits = [
    { value: timeLeft.days, label: "Dias" },
    { value: timeLeft.hours, label: "Horas" },
    { value: timeLeft.minutes, label: "Min" },
    { value: timeLeft.seconds, label: "Seg" },
  ];

  return (
    <div className="inline-flex items-center gap-4 bg-destructive/10 border border-destructive/20 rounded-lg px-6 py-4">
      <div className="flex items-center gap-2">
        <Clock className="w-5 h-5 text-destructive" />
        <span className="font-semibold text-foreground">Oferta termina em:</span>
      </div>
      <div className="flex gap-2">
        {timeUnits.map((unit, index) => (
          <div key={index} className="flex items-center gap-1">
            <div className="bg-destructive text-destructive-foreground rounded-md px-3 py-2 min-w-[3rem] text-center">
              <div className="text-2xl font-bold leading-none" data-testid={`countdown-${unit.label.toLowerCase()}`}>
                {String(unit.value).padStart(2, "0")}
              </div>
              <div className="text-xs mt-1 opacity-90">{unit.label}</div>
            </div>
            {index < timeUnits.length - 1 && (
              <span className="text-2xl font-bold text-foreground/50">:</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
