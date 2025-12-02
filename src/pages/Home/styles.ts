import styled from "styled-components";

export const HomeContainer = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;

  form {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3.5rem;
  }
`;

interface CountdownButtonProps {
  stopTask?: boolean;
}

export const CountdownButton = styled.button<CountdownButtonProps>`
  width: 100%;
  border: 0;
  padding: 1rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  cursor: pointer;
  background-color: ${(props) =>
    props.stopTask ? props.theme["red-500"] : props.theme["green-500"]};
  color: ${(props) => props.theme["gray-100"]};
  transition: all 0.2s;

  &:not(:disabled):hover {
    background-color: ${(props) =>
      props.stopTask ? props.theme["red-700"] : props.theme["green-700"]};
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }

  &:focus {
    box-shadow: none;
    border-color: ${(props) =>
      props.stopTask ? props.theme["red-500"] : props.theme["green-500"]};
  }
`;
