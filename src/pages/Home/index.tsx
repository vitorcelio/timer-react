import { zodResolver } from "@hookform/resolvers/zod";
import { HandPalm, Play } from "phosphor-react";
import { FormProvider, useForm } from "react-hook-form";
import zod from "zod";
import { Countdown } from "./components/Countdown";
import { NewTaskForm } from "./components/NewTaskForm";
import { CountdownButton, HomeContainer } from "./styles";
import { useContext } from "react";
import { TaskContext } from "../../contexts/TaskContext";

const formNewTaskValidationSchema = zod.object({
  task: zod.string().min(1, "Informa a tarefa!"),
  minutes: zod
    .number()
    .min(5, "O valor mínimo deve ser 5 minutos!")
    .max(60, "O valor máximo deve ser 60 minutos!"),
});

type NewTaskFormData = zod.infer<typeof formNewTaskValidationSchema>;

export function Home() {
  const { activeTask, handleCreateTask, handleInterruptTask } =
    useContext(TaskContext);
  const newTaskForm = useForm<NewTaskFormData>({
    resolver: zodResolver(formNewTaskValidationSchema),
    defaultValues: {
      task: "",
      minutes: 0,
    },
  });
  const { handleSubmit, watch, reset } = newTaskForm;
  const task = watch("task");
  const isSubmitDisabled = !task;

  function handleCreateTaskAndResetForm(data: NewTaskFormData) {
    handleCreateTask(data);
    reset();
  }

  return (
    <HomeContainer>
      <form action="" onSubmit={handleSubmit(handleCreateTaskAndResetForm)}>
        <FormProvider {...newTaskForm}>
          <NewTaskForm />
        </FormProvider>
        <Countdown />

        {!activeTask ? (
          <CountdownButton disabled={isSubmitDisabled} type="submit">
            <Play size={24} />
            Começar
          </CountdownButton>
        ) : (
          <CountdownButton stopTask type="button" onClick={handleInterruptTask}>
            <HandPalm size={24} />
            Interromper
          </CountdownButton>
        )}
      </form>
    </HomeContainer>
  );
}
