const { QuickDB } = require("quick.db");
const db = new QuickDB();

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
  }, 35000);

  const xpKey = `xp_${message.guild.id}_${message.author.id}`;
  const levelKey = `level_${message.guild.id}_${message.author.id}`;

  const xp = (await db.get(xpKey)) || 0;
  const level = parseInt((await db.get(levelKey)) || 1, 10);
  const xpGive = Math.floor(Math.random() * (70 - 35 + 1) + 35);

  const nextLevel = level + 1;
  const xpNeeded = nextLevel * 2 * 250 + 250;
  const totalXp = xp + xpGive;

  if (totalXp >= xpNeeded) {
    const newXp = Math.max(0, totalXp - xpNeeded);
    await db.set(xpKey, newXp);
    await db.set(levelKey, nextLevel);

    const embed = client.embedBuilder(
      client,
      message,
      `${message.author.username} has just reached Level ${nextLevel}!`,
      "",
      "#b7e445"
    );

    const targetChannel =
      (levelSettings.Level_Up?.Channel &&
        message.guild.channels.cache.get(levelSettings.Level_Up.Channel)) ||
      message.channel;

    await targetChannel.send({ embeds: [embed] }).catch(() => {});

    const rolesList = levelSettings.Level_Up?.Roles || [];
    const rewardIndex = rolesList.findIndex(
      (r) => parseInt(r.Level, 10) === nextLevel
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
  } else {
    await db.add(xpKey, xpGive);
  }
};

module.exports = { manageLeveling };
