module.exports = {
  name: "botinfo",
  category: "info",
  description: "Allows you to view information on the bot.",
  permissions: [],
  cooldown: 0,
  aliases: ["binfo", "infobot", "bottinfo"],
  usage: "botinfo",
  slash: true,
};

function formatUptime(ms) {
  const totalSeconds = Math.floor((ms || 0) / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  parts.push(`${seconds}s`);
  return parts.join(" ");
}

function buildBotEmbed(client, target, prefix) {
  const arrow = "<:ArrowRightGray:1578883543591948299>";
  const creator = "<@NEONSH_ID>"; // Zamijeni NEONSH_ID sa pravim Discord ID-jem od neonsh
  const editor = "<@475564719915401218>";

  const guildCount = client.guilds?.cache?.size ?? 0;
  const userCount =
    client.guilds?.cache?.reduce((acc, g) => acc + (g.memberCount || 0), 0) ??
    client.users?.cache?.size ??
    0;
  const commandCount = client.commands?.size ?? [...(client.commands?.values() || [])].length;
  const ping = Math.round(client.ws?.ping ?? 0);
  const uptime = formatUptime(client.uptime);

  const description = [
    `${arrow} **Bot:** **${client.user.username}** (\`${client.user.id}\`)`,
    `${arrow} **Created by:** **neonsh** (${creator})`,
    `${arrow} **Reworked by:** **Havannq** (${editor})`,
    `${arrow} **Prefix:** \`${prefix}\``,
    `${arrow} **Commands:** **${commandCount}**`,
    `${arrow} **Servers:** **${guildCount}**`,
    `${arrow} **Users:** **${userCount}**`,
    `${arrow} **Ping:** **${ping}ms**`,
    `${arrow} **Uptime:** **${uptime}**`,
    `${arrow} **Node.js:** \`${process.version}\``,
  ].join("\n");

  const embed = client.embedBuilder(
    client,
    target,
    `🔹 ${client.user.username} — Bot Info`,
    description,
    "#60b8ff"
  );

  const avatarUrl = client.user?.displayAvatarURL({ size: 1024, dynamic: true });
  if (avatarUrl) {
    embed.setThumbnail(avatarUrl);
  }

  return embed;
}

module.exports.run = async (client, message) => {
  const prefix = client.conf?.Settings?.Prefix || "!";
  return message.channel.send({
    embeds: [buildBotEmbed(client, message, prefix)],
  });
};

module.exports.slashRun = async (client, interaction) => {
  const prefix = interaction.px || client.conf?.Settings?.Prefix || "/";
  return interaction.reply({
    embeds: [buildBotEmbed(client, interaction, prefix)],
  });
};
