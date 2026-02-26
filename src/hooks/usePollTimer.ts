import { useEffect, useState } from "react";

export const usePollTimer = (endTime?: string) => {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (!endTime) return;

    const interval = setInterval(() => {
      const remaining =
        new Date(endTime).getTime() - Date.now();

      setTimeLeft(Math.max(0, Math.floor(remaining / 1000)));
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime]);

  return timeLeft;
};