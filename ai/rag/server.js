import { stdin, stdout } from "process";
import rl from "readline/promises";
import getLLmResponse from "./llm.js";

async function main() {
  // user input
  const readline = rl.createInterface({
    input: stdin,
    output: stdout,
  });
  const userInput = await readline.question("Enter your Message");

  const response = await getLLmResponse(userInput);

  for await (const chunk of response) {
    stdout.write(chunk.content);
  }
}

main();
