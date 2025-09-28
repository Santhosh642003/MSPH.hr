'''import ollama

def package():
# Initialize the Ollama client
   client = ollama.Client()

# Define the model and the input prompt
   model = "hr"  # Replace with your model name
   prompt = "can i get a leave on monday this week?"

# Send the query to the model
   response = client.generate(model=model, prompt=prompt)

# Print the response from the model
   print("Response from Ollama:")
   print(response.response)'''

import ollama
import re
import sys
import traceback


def package(prompt: str) -> str:
   """Call Ollama to generate a response for the given prompt.

   Returns the extracted output or the raw response. May raise exceptions.
   """
   # Initialize the Ollama client
   client = ollama.Client()

   # Define the model
   model = "hr"  # Replace with your model name

   # Send the query to the model
   response = client.generate(model=model, prompt=prompt)

   # Extract text between <think>...</think>
   match = re.search(r"<think>(.*?)</think>", response.response, re.DOTALL)
   output = match.group(1).strip() if match else response.response

   # Write the output to a file (best-effort)
   try:
      with open("ollama_output.txt", "w") as f:
         f.write(output)
   except Exception:
      # Non-fatal; just log to stderr
      print("Warning: failed to write ollama_output.txt", file=sys.stderr)

   return output


def main():
   # Join all argv pieces so prompts with spaces work fine
   prompt = " ".join(sys.argv[1:]).strip()
   if not prompt:
      print("Error: No prompt provided.", file=sys.stderr)
      # Provide a helpful message to stdout so backend can return something
      print("I didn't receive a question. Please provide a prompt.")
      sys.exit(1)

   try:
      result = package(prompt)
      # If result is empty, fall through to fallback
      if result and str(result).strip():
         print(result)
         return
   except Exception as e:
      # Log full traceback to stderr for debugging
      traceback.print_exc(file=sys.stderr)

   # Fallback / dev response when Ollama call fails or returns nothing
   fallback = f"I'm having trouble reaching the AI right now. You asked: '{prompt}'. Please try again later."
   print(fallback)


if __name__ == "__main__":
   main()