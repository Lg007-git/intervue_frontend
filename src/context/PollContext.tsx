import React, { createContext, useContext, useEffect, useState } from "react";
import { fetchActivePoll } from "../api/api";
import { useSocket } from "../hooks/useSocket";

interface PollContextType {
  poll: any;
  results: any[];
  setPoll: any;
  setResults: any;
  loading: boolean;
}

const PollContext = createContext<PollContextType | null>(null);

export const PollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [poll, setPoll] = useState<any>(null);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const socketRef = useSocket();

  // STATE RECOVERY
  useEffect(() => {
    fetchActivePoll()
      .then(res => setPoll(res.data))
      .catch(() => alert("Failed to fetch poll"))
      .finally(() => setLoading(false));
  }, []);

  // SOCKET LISTENERS
  useEffect(() => {
    const socket = socketRef.current;
    if (!socket) return;

    socket.on("poll:update", (data) => {
      setResults(data);
    });

    socket.on("poll:ended", () => {
      alert("Poll Ended");
    });

    return () => {
      socket.off("poll:update");
      socket.off("poll:ended");
    };
  }, [socketRef]);

  return (
    <PollContext.Provider value={{ poll, results, setPoll, setResults, loading }}>
      {children}
    </PollContext.Provider>
  );
};

export const usePoll = () => {
  const context = useContext(PollContext);
  if (!context) throw new Error("PollContext missing");
  return context;
};