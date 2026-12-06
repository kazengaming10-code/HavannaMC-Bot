module.exports = {
  name: "serverinfo",
  category: "info",
  description: "Allows you to view information on the server.",
  permissions: [],
  cooldown: 0,
  aliases: ["sinfo", "servinfo"],
  usage: "serverinfo",
  slash: true,
};

function buildServerEmbed(client, target, guild) {
  const arrow = "<:ArrowRightGray:1578883543591948299>";

  const description = [
    `${arrow} Created: <t:${Math.round(guild.createdTimestamp / 1000)}:R>`,
    `${arrow} Guild ID: **${guild.id}**`,
    `${arrow} Server Owner: <@!${guild.ownerId}>`,
    `${arrow} Channels: **${guild.channels.cache.size}**`,
    `${arrow} Roles: **${guild.roles.cache.size}**`,
    `${arrow} Server Boost Tier: **${guild.premiumTier}**`,
    `${arrow} Boost Count: **${guild.premiumSubscriptionCount || 0}**`,
    `${arrow} Emoji Count: **${guild.emojis.cache.size}**`,
  ].join("\n");

  const embed = client.embedBuilder(
    client,
    target,
    `${guild.name}'s Information`,
    description,
    "#60b8ff"
  );

  const iconUrl = guild.iconURL({ size: 1024, dynamic: true });
  if (iconUrl) {
    embed.setThumbnail(iconUrl);
  }

  return embed;
}

module.exports.run = async (client, message) => {
  return message.channel.send({
    embeds: [buildServerEmbed(client, message, message.guild)],
  });
};

module.exports.slashRun = async (client, interaction) => {
  return interaction.reply({
    embeds: [buildServerEmbed(client, interaction, interaction.guild)],
  });
};
