import test from "node:test";
import assert from "node:assert/strict";
import { createChatResponder } from "../src/chat.js";

test("replies when another player mentions the bot", () => {
  const respond = createChatResponder({ botName: "HelperBot", now: () => 20_000 });

  assert.equal(
    respond({ type: "chat", source_name: "Alex", message: "Hello HelperBot!" }),
    "Hi Alex! I'm online, but still learning how to play."
  );
});

test("ignores the bot's own messages and unrelated chat", () => {
  const respond = createChatResponder({ botName: "HelperBot" });

  assert.equal(respond({ type: "chat", source_name: "HelperBot", message: "HelperBot" }), null);
  assert.equal(respond({ type: "chat", source_name: "Alex", message: "Hello everyone" }), null);
});

test("limits replies per player and supports a help command", () => {
  let time = 20_000;
  const respond = createChatResponder({ botName: "HelperBot", now: () => time });

  assert.match(respond({ type: "chat", source_name: "Alex", message: "!bot help" }), /not implemented yet/);
  assert.equal(respond({ type: "chat", source_name: "Alex", message: "HelperBot?" }), null);

  time += 15_000;
  assert.match(respond({ type: "chat", source_name: "Alex", message: "HelperBot?" }), /Hi Alex/);
});
