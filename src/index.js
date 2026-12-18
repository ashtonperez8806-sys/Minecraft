import bedrock from "bedrock-protocol";
import { createChatResponder } from "./chat.js";
import { loadConfig } from "./config.js";

let client;

try {
  const config = loadConfig();
  const respondToChat = createChatResponder({
    botName: config.username,
    enabled: config.chatEnabled
  });

  client = bedrock.createClient({
    host: config.host,
    port: config.port,
    username: config.username,
    raknetBackend: "jsp-raknet",
    onMsaCode: ({ user_code: code, verification_uri: url }) => {
      console.log(`Sign in with the bot's Microsoft account: ${url}`);
      console.log(`Enter this code: ${code}`);
    }
  });

  client.on("join", () => console.log(`Joined ${config.host}:${config.port} as ${config.username}.`));
  client.on("spawn", () => console.log("Spawned in the world. Press Ctrl+C to stop the bot."));
  client.on("text", (packet) => {
    const reply = respondToChat(packet);
    if (!reply) return;

    client.queue("text", {
      type: "chat",
      needs_translation: false,
      source_name: config.username,
      xuid: "",
      platform_chat_id: "",
      filtered_message: "",
      message: reply
    });
  });
  client.on("kick", (reason) => console.error("The server kicked the bot:", reason));
  client.on("error", (error) => console.error("Bedrock connection error:", error));
  client.on("close", () => {
    console.log("Disconnected from the world.");
    process.exitCode = 1;
  });

  const shutdown = () => {
    console.log("\nDisconnecting...");
    client.close();
  };
  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
