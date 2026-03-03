import { useMutation } from "@tanstack/react-query";

export function useCreateWaitlist() {
  return useMutation({
    mutationFn: async (data: { email: string }) => {
      // Standalone frontend: store email locally (no backend required)
      console.log("Waitlist signup:", data.email);
      // Simulate a small async delay
      await new Promise((resolve) => setTimeout(resolve, 600));
      return { success: true, email: data.email };
    },
  });
}
