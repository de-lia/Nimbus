import { useUser } from "../contexts/UserContext";

export default function useXP() {
  const { addXP } = useUser();

  const completeLesson = (baseXP = 50) => {
    addXP(baseXP);
  };

  return { completeLesson };
}
