// index.js
import startTelegramBot from "./telegram_bot.js"; // ← default export
import { runWhatsAppBot } from "./whatsapp_bot.js";

const run = async () => {
  try {
    // Run both bots at the same time
    await Promise.all([
      startTelegramBot(), // Telegram
      runWhatsAppBot()    // WhatsApp
    ]);
  } catch (err) {
    console.error("Error running bots:", err);
    process.exit(1);
  }
};

run();