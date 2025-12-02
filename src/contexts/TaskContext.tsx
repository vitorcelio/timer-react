import { createContext, useEffect, useReducer, useState } from "react";
import {
  addNewTaskAction,
  finishTaskAction,
  interruptTaskAction,
} from "../reducers/tasks/actions";
import { Task, tasksReducer } from "../reducers/tasks/reducer";

interface NewTaskFormData {
  task: string;
  minutes: number;
}

interface TaskContextType {
  tasks: Task[];
  activeTask: Task | undefined;
  secondsPassed: number | 0;
  handleTaskFinished: () => void;
  handleSecondsPassed: (seconds: number) => void;
  handleCreateTask: (data: NewTaskFormData) => void;
  handleInterruptTask: () => void;
}

interface TaskContextProviderProps {
  children: React.ReactNode;
}

export const TaskContext = createContext({} as TaskContextType);

export function TaskContextProvider({ children }: TaskContextProviderProps) {
  const [tasksState, dispatch] = useReducer(
    tasksReducer,
    {
      tasks: [],
      taskActiveId: null,
    },
    (initialState) => {
      const storedStateAsJSON = localStorage.getItem("@timer:tasks");
      if (storedStateAsJSON) {
        return JSON.parse(storedStateAsJSON);
      }

      return initialState;
    }
  );
  const { tasks, taskActiveId } = tasksState;
  const [secondsPassed, setSecondsPassed] = useState(0);

  const activeTask = tasks.find((item) => item.id === taskActiveId);

  function handleSecondsPassed(seconds: number) {
    setSecondsPassed(seconds);
  }

  function handleTaskFinished() {
    dispatch(finishTaskAction());
  }

  function handleCreateTask(data: NewTaskFormData) {
    const newTask: Task = {
      id: String(new Date().getTime()),
      task: data.task,
      minutes: data.minutes,
      startDate: new Date(),
    };

    dispatch(addNewTaskAction(newTask));
    setSecondsPassed(0);
  }

  function handleInterruptTask() {
    dispatch(interruptTaskAction());
  }

  useEffect(() => {
    const tasksStorages = JSON.stringify(tasksState);

    if (tasksStorages) {
      localStorage.setItem("@timer:tasks", tasksStorages);
    }
  }, [tasksState]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        activeTask,
        secondsPassed,
        handleTaskFinished,
        handleSecondsPassed,
        handleCreateTask,
        handleInterruptTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}
