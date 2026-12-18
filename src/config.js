function required(name) {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required setting ${name}. Copy .env.example to .env and fill it in.`);
  }

  return value;
}

function parsePort(value) {
  const port = Number(value ?? 19132);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("MC_PORT must be an integer from 1 to 65535.");
  }

  return port;
}

export function loadConfig() {
  const chatSetting = (process.env.BOT_CHAT ?? "true").toLowerCase();
  if (chatSetting !== "true" && chatSetting !== "false") {
    throw new Error("BOT_CHAT must be either true or false.");
  }

  return {
    host: required("MC_HOST"),
    port: parsePort(process.env.MC_PORT),
    username: required("MC_USERNAME"),
    chatEnabled: chatSetting === "true"
  };
}
