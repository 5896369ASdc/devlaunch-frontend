import Vapi from "@vapi-ai/web";

// Initialize Vapi instance using environment variable
export const vapi = new Vapi(import.meta.env.VITE_VAPI_API_KEY);

// Get assistant ID from environment variable
const assistantId = import.meta.env.VITE_ASSISTANT_ID;

// Start the assistant with optional variables
export const startAssistant = async (firstName, lastName, email, phone) => {
  const assistantOverrides = {
    variableValues: {
      firstName,
      lastName,
      email,
      phone,
    },
  };

  return await vapi.start(assistantId, assistantOverrides);
};

// Stop the assistant
export const stopAssistant = () => {
  vapi.stop();
};
