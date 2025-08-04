import { useEffect, useState } from "react";

function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []); //timer starts only when compoenet mounts

  const formatTime = () => {
    let hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();
    const meridian = hours > 12 ? "PM" : "AM";

    hours = hours % 12;

    return `${padZero(hours)}:${padZero(minutes)}:${padZero(
      seconds
    )}:${meridian}`;
  };

  const padZero = (number) => {
    return (number < 10 ? "0" : "") + number;
  };
  return (
    <>
      <div className="clockExterior">
        <div className="clockInterior">
          <p>{formatTime()}</p>
        </div>
      </div>
    </>
  );
}
export default DigitalClock;
