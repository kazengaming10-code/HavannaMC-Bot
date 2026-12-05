const { EmbedBuilder } = require("discord.js");
const { QuickDB } = require("quick.db");
const db = new QuickDB();

module.exports = async (client, member) => {
  const settings = client.conf.Welcome_System;
  const channel = client.channels.cache.get(settings.Channel);

  if (!settings.Enabled) return;

  let nwcCh = client.channels.cache.get(
    client.conf.Settings.Newcomers_Channel || client.conf.Settings.Newcommers_Channel
  );
  if (nwcCh) {
    nwcCh
      .send({
        content: `👋 ${member.user.toString()} please accept the rules to proceed.`,
      })
      .then(async (msg) => {
        await db.set(`newcomers_${member.guild.id}_${member.id}`, {
          msg: msg.id,
        });
      })
      .catch(() => {});
  }

  if (!channel && settings.Type !== "dm") return;

  if (settings.Type == "embed") {
    const embed = new EmbedBuilder()
      .setColor(client.conf.Settings.Embed_Color || "#FFD700")
      .setTitle(`Welcome to ${member.guild.name}!`)
      .setDescription(
        `Welcome ${member} to the server, you are our **${member.guild.memberCount}** member!`
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
      .setTimestamp();

    channel
      .send({ embeds: [embed] })
      .then(async (msg) => {
        await db.set(`wlcmEmbed_${member.guild.id}_${member.id}`, {
          msg: msg.id,
        });
      })
      .catch(() => {});
  } else if (settings.Type == "message") {
    channel
      .send(
        `Welcome ${member} to the server, You are our ${member.guild.memberCount} member!`
      )
      .then(async (msg) => {
        await db.set(`wlcmEmbed_${member.guild.id}_${member.id}`, {
          msg: msg.id,
        });
      })
      .catch(() => {});
  } else if (settings.Type == "dm") {
    member.user
      .send(
        `Welcome ${member} to the server, You are our ${member.guild.memberCount} member!`
      )
      .catch(() => {});
  }
};
