import requests
import json

# Set up the base URL for the local Ollama API
url = "http://127.0.0.1:11434/api/chat"

##payload1 = {
##    "model": "qwen3:8b",  # Replace with the model name you're using
##    "messages": [{"role": "user", "content": "You are an HR assistant in a Tech based multinational company. Answer all questions politely, professionally, and in the context of HR policies, leave, benefits, and workplace guidelines. Respond clearly and helpfully, as if you are assisting an employee in a corporate office.Company name is MSHP"}]
##}
##response1 = requests.post(url, json=payload1, stream=True)

# Define the payload (your input prompt)
payload = {
    "model": "qwen3:8b",  # Replace with the model name you're using
    "messages": [{"role": "user", "content": "what is you role"}]
}

# Send the HTTP POST request with streaming enabled
response = requests.post(url, json=payload, stream=True)

# Check the response status
if response.status_code == 200:
    print("Streaming response from Ollama:")
    for line in response.iter_lines(decode_unicode=True):
        if line:  # Ignore empty lines
            try:
                # Parse each line as a JSON object
                json_data = json.loads(line)
                # Extract and print the assistant's message content
                if "message" in json_data and "content" in json_data["message"]:
                    print(json_data["message"]["content"], end="")
            except json.JSONDecodeError:
                print(f"\nFailed to parse line: {line}")
    print()  # Ensure the final output ends with a newline
else:
    print(f"Error: {response.status_code}")
    print(response.text)