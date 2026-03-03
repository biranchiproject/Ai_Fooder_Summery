import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useCreateWaitlist() {
  return useMutation({
    mutationFn: async (data: { email: string }) => {
      // Validate input against shared schema
      const validated = api.waitlist.create.input.parse(data);
      
      const res = await fetch(api.waitlist.create.path, {
        method: api.waitlist.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });

      if (!res.ok) {
        let errorMessage = "Failed to join waitlist";
        try {
          const errorData = api.waitlist.create.responses[400].parse(await res.json());
          errorMessage = errorData.message;
        } catch (e) {
          // Fallback if parsing fails
        }
        throw new Error(errorMessage);
      }

      return api.waitlist.create.responses[201].parse(await res.json());
    }
  });
}
