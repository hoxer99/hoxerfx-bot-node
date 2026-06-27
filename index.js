require("dotenv").config();

const express = require("express");

// يدعم جميع إصدارات المكتبة
const TelegramBotModule = require("node-telegram-bot-api");
const TelegramBot = TelegramBotModule.default || TelegramBotModule;

const app = express();

const bot = new TelegramBot(process.env.BOT_TOKEN, {
  polling: true,
});

// عند استقبال أي رسالة
bot.on("message", async (msg) => {
  console.log("Message:", msg.text);

  try {
    await bot.sendMessage(
      msg.chat.id,
      "👋 أهلاً بك في HoxerFX Support.\n\n✅ تم استلام رسالتك، وسيتم الرد عليك بأقرب وقت."
    );
  } catch (error) {
    console.error(error);
  }
});

// صفحة رئيسية
app.get("/", (req, res) => {
  res.send("HoxerFX Bot is Running");
});

// تشغيل السيرفر
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

console.log("🤖 Bot Started...");