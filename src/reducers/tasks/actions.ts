import { Task } from "./reducer";

export enum TaskActionTypes {
  TASK_ADD_NEW,
  TASK_INTERRUPTED,
  TASK_FINISHED,
}

export function addNewTaskAction(newTask: Task) {
  return {
    type: TaskActionTypes.TASK_ADD_NEW,
    payload: {
      newTask,
    },
  };
}

export function interruptTaskAction() {
  return {
    type: TaskActionTypes.TASK_INTERRUPTED,
  };
}

export function finishTaskAction() {
  return {
    type: TaskActionTypes.TASK_FINISHED,
  };
}