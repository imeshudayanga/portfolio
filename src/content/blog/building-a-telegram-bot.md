---
title: Building your first Telegram bot
description: A quick overview of how Telegram bots work and where to start.
date: 2026-12-18
tags: [bots, tutorial]
---

Telegram bots are a great first project. Here is the short version of how they work.

## The basics

1. Talk to **@BotFather** to create a bot and get a token.
2. Your code receives updates (messages) from Telegram.
3. Your code replies using the Bot API.

```js
bot.on('message', (msg) => {
  bot.sendMessage(msg.chat.id, 'Hello!');
});
```

That is all you need to get a simple bot running.
