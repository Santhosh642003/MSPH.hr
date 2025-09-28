const express = require("express");
const router = express.Router();
const { execFile } = require("child_process");
const path = require("path");

// Intentionally not requiring auth so this endpoint is available to all clients
// const auth = require("../middleware/auth");

router.post("/ask_ai", async (req, res) => {
  try {
    const { question } = req.body;
    if (!question) return res.status(400).json({ message: "Question is required" });

    // Call package.py with the question as argv using execFile to avoid shell quoting issues
    const scriptPath = path.resolve(__dirname, '..', 'package.py');
    execFile('python3', [scriptPath, question], { timeout: 20_000 }, (error, stdout, stderr) => {
      // If script wrote to stderr but still produced stdout, log stderr but return stdout
      if (stderr) {
        console.warn(`package.py stderr: ${stderr}`);
      }

      if (error) {
        // For debugging, include error message but don't leak internals to clients
        console.error(`package.py error: ${error.message}`);
        // If there is stdout, prefer to return it as the model may still have responded
        if (stdout && stdout.trim()) {
          return res.json({ answer: stdout.trim() });
        }
        return res.status(500).json({ message: "Error processing the request" });
      }

  // Send the output from package.py back to the frontend
  const answer = (stdout && stdout.toString().trim()) || (stderr && stderr.toString().trim()) || '';
  res.json({ answer });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "AI service unavailable" });
  }
});

module.exports = router;
