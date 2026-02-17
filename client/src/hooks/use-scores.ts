import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type CreateScoreInput } from "@shared/routes";

// GET /api/scores
export function useScores() {
  return useQuery({
    queryKey: [api.scores.list.path],
    queryFn: async () => {
      const res = await fetch(api.scores.list.path, { credentials: "include" });
      if (!res.ok) throw new Error('Failed to fetch scores');
      return api.scores.list.responses[200].parse(await res.json());
    },
  });
}

// POST /api/scores
export function useCreateScore() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateScoreInput) => {
      // Ensure score and totalQuestions are integers (zod schema expects numbers)
      const payload = {
        ...data,
        score: Number(data.score),
        totalQuestions: Number(data.totalQuestions),
      };

      const validated = api.scores.create.input.parse(payload);
      const res = await fetch(api.scores.create.path, {
        method: api.scores.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.scores.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error('Failed to submit score');
      }
      return api.scores.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.scores.list.path] });
    },
  });
}
