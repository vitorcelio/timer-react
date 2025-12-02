import { TaskActionTypes } from "./actions";

export interface Task {
  id: string;
  task: string;
  minutes: number;
  startDate: Date;
  interruptedDate?: Date;
  finishedDate?: Date;
}

interface TaskAction {
  type: TaskActionTypes;
  payload?: any;
}

interface TaskState {
  tasks: Task[];
  taskActiveId: string | null;
}

export function tasksReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case TaskActionTypes.TASK_ADD_NEW:
      return {
        ...state,
        tasks: [...state.tasks, action.payload.newTask],
        taskActiveId: action.payload.newTask.id,
      };

    case TaskActionTypes.TASK_INTERRUPTED:
      return {
        ...state,
        tasks: state.tasks.map((item) => {
          if (item.id === state.taskActiveId) {
            return { ...item, interruptedDate: new Date() };
          } else {
            return item;
          }
        }),
        taskActiveId: null,
      };

    case TaskActionTypes.TASK_FINISHED:
      return {
        ...state,
        tasks: state.tasks.map((item) => {
          if (item.id === state.taskActiveId) {
            return { ...item, finishedDate: new Date() };
          } else {
            return item;
          }
        }),
        taskActiveId: null,
      };
    default:
      return state;
  }
}
