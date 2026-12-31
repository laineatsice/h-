
export const botConfig = {
  // =========================
  // BOT SETTINGS
  // =========================

  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID,

  // ONLY THESE USER IDs CAN USE ADMIN COMMANDS.
  owners: (process.env.OWNER_IDS || "")
    .split(",")
    .map(id => id.trim())
    .filter(Boolean),

  // =========================
  // EMBED SETTINGS
  // =========================

  embedColor: ffc6d0,

  footer: "Harpers • Gamenight Badges",

  // =========================
  // CUSTOM TEXT
  // EDIT THE TEXT INSIDE THE QUOTATION MARKS
  // =========================

  text: {

    // Text displayed at the top of /badgeinfo
    badgeInfoIntro:
      "Welcome to the Harpers! Here you can discover all available badges.",

    // Text displayed at the top of /badgeprofile
    badgeProfileIntro:
      "Personal badge collection displayed.",

    // Text displayed when someone receives a badge
    badgeAwardMessage:
      "Congratulations! You have obtained a new badge!",

    // Text displayed when there are no badges
    noBadges:
      "There are currently no badges added.",

    // Text displayed when a member has no badges
    emptyProfile:
      "You haven't obtained any badges yet.",

    // Text displayed after creating a badge
    badgeCreated:
      "A new badge has been successfully created!",

    // Text displayed after awarding a badge
    badgeAwarded:
      "Successfully awarded!",

    // Text displayed when an error occurs
    error:
      "Something went wrong. Please try again later."
  }
};

  return colors[Math.floor(Math.random() * colors.length)];
}

export default botConfig;
