import { useStored } from '../lib/storage';
import { toISO } from '../lib/dates';

export default function Goal() {
  const [goals, setGoals] = useStored<Record<string, string>>('goals', {});
  const today = toISO(new Date());
  return (
    <div className="px-2 pt-2">
      <label htmlFor="goal" className="sr-only">Goal of the day</label>
      <input
        id="goal"
        className="goal-input"
        value={goals[today] ?? ''}
        maxLength={120}
        placeholder="What is your goal for today?"
        onChange={(e) => setGoals((g) => ({ ...g, [today]: e.target.value }))}
      />
    </div>
  );
}
