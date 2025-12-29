import { useEffect, useState } from "react";

export const TodoDate = () => {
  const [dateTime, setDateTime] = useState("");

  const getDateTime = () => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString();
    const formattedTime = now.toLocaleTimeString();
    setDateTime(`${formattedDate} - ${formattedTime}`);
  };

  useEffect(() => {
    getDateTime();
    const interval = setInterval(getDateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return <h1 className="date-time">{dateTime}</h1>;
};
