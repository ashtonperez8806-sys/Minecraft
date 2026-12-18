# Minecraft Bedrock Bot

This is an experimental Minecraft Bedrock client bot. It connects as a separate
Microsoft/Xbox account, prints the Microsoft device sign-in instructions, and
can reply when a player mentions its gamertag or types `!bot help`.

It is **not sentient** and does not yet move, gather resources, build, fight, or
manage hunger/health. `mineflayer-pathfinder` is a Mineflayer plugin for Java
Edition bots; it does not make this Bedrock client able to move. The similarly
named `minecraft-pathfinder` targets servers that allow flight, not ordinary
survival worlds. Neither is suitable for this bot.

Bedrock movement is driven by client-authoritative input and server corrections,
so reliable survival pathfinding needs a Bedrock-aware world model, movement
simulation, and interaction handling. That layer is not implemented here;
sending guessed movement packets would not make a dependable survival bot.

## Bedrock movement status

A Bedrock-native runtime exists with higher-level movement controls and physics,
but its repository package metadata marks it `UNLICENSED`, and it is not
published as an installable npm package. This project does not vendor or depend
on code without a usable license. The current `bedrock-protocol` client is a
lower-level transport and does not provide that runtime's world model, physics,
or pathfinding API. Until a suitably licensed Bedrock runtime is available or
those systems are implemented here, the supported behavior is limited to
connecting and chat.

## Requirements

- Node.js 22.9 or newer
- Minecraft Bedrock on the bot account
- A Bedrock world opened to LAN or a Bedrock server that permits the account
- The bot account must be signed in through the Microsoft device-code prompt

A normal single-player world is not reachable by a separate client until it is
opened to LAN. Public servers may prohibit automated clients; only connect where
you have permission.

## Run

1. Copy `.env.example` to `.env`.
2. Set `MC_HOST`, `MC_PORT`, and `MC_USERNAME` for your world/server and bot
   account.
3. Install dependencies with `npm install --ignore-scripts`. The bot explicitly
   uses the JavaScript RakNet backend, so the native backend build is not needed.
4. Start with `npm start`.
5. On first sign-in, follow the printed URL and code using the bot account.

Keep `.env` private. Authentication tokens are managed by the Bedrock protocol
library outside this repository; do not share the account or token cache.

Run the local tests with `npm test`.
