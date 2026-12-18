const CHAT_COOLDOWN_MS = 15_000;

export function createChatResponder({ botName, enabled = true, now = Date.now }) {
  const lastReplyByPlayer = new Map();

  return function respondToChat(packet) {
    if (!enabled || packet.type !== "chat" || !packet.source_name || !packet.message) {
      return null;
    }

    if (packet.source_name.toLowerCase() === botName.toLowerCase()) {
      return null;
    }

    const message = packet.message.trim();
    const mentionsBot = message.toLowerCase().includes(botName.toLowerCase());
    const isHelpCommand = message.toLowerCase() === "!bot help";
    if (!mentionsBot && !isHelpCommand) {
      return null;
    }

    const currentTime = now();
    const previousReply = lastReplyByPlayer.get(packet.source_name) ?? 0;
    if (currentTime - previousReply < CHAT_COOLDOWN_MS) {
      return null;
    }

    lastReplyByPlayer.set(packet.source_name, currentTime);
    if (isHelpCommand) {
      return "I can chat for now. Autonomous movement and survival are not implemented yet.";
    }

    return `Hi ${packet.source_name}! I'm online, but still learning how to play.`;
  };
}
