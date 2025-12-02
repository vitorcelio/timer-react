import { differenceInSeconds } from "date-fns";
import { useContext, useEffect } from "react";
import { CountdownContainer, Separator } from "./styles";
import { TaskContext } from "../../../../contexts/TaskContext";

export function Countdown() {
  const { activeTask, handleTaskFinished, secondsPassed, handleSecondsPassed } =
    useContext(TaskContext);

  const totalSeconds = activeTask ? activeTask.minutes * 60 : 0;
  const currentSeconds = activeTask ? totalSeconds - secondsPassed : 0;

  const minutesShow = Math.floor(currentSeconds / 60);
  const secondsShow = currentSeconds % 60;

  const minutesString = String(minutesShow).padStart(2, "0");
  const secondsString = String(secondsShow).padStart(2, "0");

  useEffect(() => {
    if (activeTask) {
      document.title = `${minutesString} : ${secondsString}`;
    }
  }, [minutesString, secondsString, activeTask]);

  useEffect(() => {
    let interval: number;

    if (activeTask) {
      interval = setInterval(() => {
        const differenceSeconds = differenceInSeconds(
          new Date(),
          activeTask.startDate
        );

        if (differenceSeconds >= totalSeconds) {
          handleTaskFinished();
          clearInterval(interval);
          handleSecondsPassed(totalSeconds);
        } else {
          handleSecondsPassed(differenceSeconds);
        }
      }, 1000);
    }

    return () => {
      clearInterval(interval);
    };
  }, [activeTask, totalSeconds, handleTaskFinished, handleSecondsPassed]);

  return (
    <CountdownContainer>
      <span>{minutesString[0]}</span>
      <span>{minutesString[1]}</span>
      <Separator>:</Separator>
      <span>{secondsString[0]}</span>
      <span>{secondsString[1]}</span>
    </CountdownContainer>
  );
}
