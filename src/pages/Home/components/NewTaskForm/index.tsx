import { useContext } from "react";
import { useFormContext } from "react-hook-form";
import { FormContainer, MinutesInput, TaskInput } from "./styles";
import { TaskContext } from "../../../../contexts/TaskContext";

export function NewTaskForm() {
  const { activeTask } = useContext(TaskContext);
  const { register } = useFormContext();

  return (
    <FormContainer>
      <label htmlFor="task">Vou trabalhar em</label>
      <TaskInput
        type="text"
        id="task"
        placeholder="Dê um nome para o seu projeto"
        disabled={!!activeTask}
        {...register("task")}
      />

      <label htmlFor="minutes">durante</label>
      <MinutesInput
        type="number"
        id="minutes"
        placeholder="00"
        step={5}
        min={5}
        max={60}
        disabled={!!activeTask}
        {...register("minutes", { valueAsNumber: true })}
      />

      <span>minutos.</span>
    </FormContainer>
  );
}
