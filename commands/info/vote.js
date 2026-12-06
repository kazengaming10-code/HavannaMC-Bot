const { ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");

module.exports = {
  name: "vote",
  category: "info",
  description: "Links for voting.",
  permissions: [],
  cooldown: 0,
  aliases: ["servervote"],
  usage: "vote",
  slash: true,
};

module.exports.run = async (client, message, args) => {
  const hmcButton = new ButtonBuilder()
    .setEmoji("<:HavannaMC:1578892329681555529>")
    .setURL("https://minecraft-mp.com/server/295045/vote/")
    .setLabel("Vote for HavannaMC")
    .setStyle(ButtonStyle.Link);

  const row = new ActionRowBuilder().addComponents(hmcButton);

  message.reply({ components: [row] });
};

module.exports.slashRun = async (client, interaction) => {
  const hmcButton = new ButtonBuilder()
    .setEmoji("<:HavannaMC:1578892329681555529>")
    .setURL("https://minecraft-mp.com/server/295045/vote/")
    .setLabel("Vote for HavannaMC")
    .setStyle(ButtonStyle.Link);

  const row = new ActionRowBuilder().addComponents(hmcButton);

  interaction.reply({ components: [row] });
};
