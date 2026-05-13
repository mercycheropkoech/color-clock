
import { useEffect, useState } from "react";
import { format } from "date-fns";
import "./App.css";

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formattedDate = format(time, "EEEE, MMMM do yyyy");
  const formattedTime = format(time, "hh:mm:ss a");

  return (
    <div className="clock-container">
      <div className="clock-card">
        <h1 className="title">Dynamic Color Clock</h1>

        <p className="date">{formattedDate}</p>

        <h2 className="time">{formattedTime}</h2>
      </div>
    </div>
  );
}

export default App;