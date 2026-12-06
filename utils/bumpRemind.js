const { QuickDB } = require("quick.db");
const db = new QuickDB();

const bump = (client) => {
  setInterval(async () => {
    try {
      const guildId = client.conf?.Settings?.Guild_ID;
      const channelId = client.conf?.Logging?.Bumps;
      if (!guildId || !channelId) return;

      const timeKey = `serverBump_${guildId}`;
      const lastKey = `lastBump_${guildId}`;

      const time = await db.get(timeKey);
      if (!time || Date.now() <= Number(time)) return;

      const last = await db.get(lastKey);

      const bumpChannel =
        client.channels.cache.get(channelId) ||
        (await client.channels.fetch(channelId).catch(() => null));

      if (bumpChannel) {
        const embed = client.embedBuilder(
          client,
          null,
          "Server can be bumped again, use /bump",
          "",
          "#1cc0f9"
        );

        const payload = { embeds: [embed] };
        if (last) {
          payload.content = `<@${last}>`;
        }

        await bumpChannel.send(payload).catch(() => {});
      }

      await db.delete(timeKey);
      if (last) {
        await db.delete(lastKey);
      }
    } catch (err) {
      console.error("Bump reminder error:", err);
    }
  }, 30000);
};

module.exports = { bump };
