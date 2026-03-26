import type { ExerciseType, Topic, Exercise } from './types';

export async function fetchExercise(
  exerciseType: ExerciseType,
  topic: Topic
): Promise<Exercise> {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ exerciseType, topic }),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch exercise: ${response.status}`);
  }

  const json = await response.json();

  if (json.error) {
    throw new Error(json.error);
  }

  // Attach type and topic to the returned data
  return {
    ...json.data,
    type: exerciseType,
    topic,
  } as Exercise;
}
