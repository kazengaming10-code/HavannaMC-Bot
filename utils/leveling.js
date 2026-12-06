const { QuickDB } = require("quick.db");
const db = new QuickDB();

// Pomoćna funkcija za računanje potrebnog XP-a (MORA biti ista kao u /rank komandi!)
const getXpNeeded = (level) => {
  return level * 300;
};

const manageLeveling = async (client, message) => {
  if (!message || message.author.bot || !message.guild) return;

  const levelSettings = client.conf?.Leveling;
  if (!levelSettings || levelSettings.Enabled === false) return;

  const ignoredChannels = levelSettings.Ignore_XP_Channels || [];
  if (ignoredChannels.includes(message.channel.id)) return;

  if (!client.talkedRecently) {
    client.talkedRecently = new Set();
  }

  if (client.talkedRecently.has(message.author.id)) return;

  client.talkedRecently.add(message.author.id);
  setTimeout(() => {
    client.talkedRecently.delete(message.author.id);
  }, 5000); // Pauza od 5 sekundi

  const xpKey = `xp_${message.guild.id}_${message.author.id}`;
  const levelKey = `level_${message.guild.id}_${message.author.id}`;

  let xp = (await db.get(xpKey)) || 0;
  let level = parseInt((await db.get(levelKey)) || 1, 10);
  const xpGive = Math.floor(Math.random() * (70 - 35 + 1) + 35);

  xp += xpGive;
  let leveledUp = false;

  while (xp >= getXpNeeded(level)) {
    xp -= getXpNeeded(level);
    level += 1;
    leveledUp = true;

    const rolesList = levelSettings.Level_Up?.Roles || [];
    const rewardIndex = rolesList.findIndex(
      (r) => parseInt(r.Level, 10) === level
    );

    if (rewardIndex !== -1 && message.member) {
      const reward = rolesList[rewardIndex];

      if (reward.ID) {
        await message.member.roles.add(reward.ID).catch(() => {});
      }

      if (rewardIndex > 0) {
        const previousReward = rolesList[rewardIndex - 1];
        if (previousReward?.ID && previousReward.ID !== reward.ID) {
          await message.member.roles.remove(previousReward.ID).catch(() => {});
        }
      }
    }
  }

  await db.set(xpKey, xp);
  await db.set(levelKey, level);

  if (leveledUp) {
    const embed = client.embedBuilder(
      client,
      message,
      `${message.author.username} has just reached Level ${level}!`,
      "",
      "#b7e445"
    );

    const targetChannel =
      (levelSettings.Level_Up?.Channel &&
        message.guild.channels.cache.get(levelSettings.Level_Up.Channel)) ||
      message.channel;

    await targetChannel.send({ embeds: [embed] }).catch(() => {});
  }
};

module.exports = { manageLeveling };
