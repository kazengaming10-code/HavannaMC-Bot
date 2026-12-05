const { EmbedBuilder } = require("discord.js");
const { QuickDB } = require("quick.db");
const db = new QuickDB();

module.exports = async (client, member) => {
  const settings = client.conf.Welcome_System;
  const channel = client.channels.cache.get(settings.Channel);

  if (!settings.Enabled || !channel) return;

  if (settings.Type === "embed") {
    const serverIp = client.conf.Settings.Server_IP || "havannamc.com";

    const embed = new EmbedBuilder()
      .setColor(client.conf.Settings.Embed_Color || "#FFC0CB")
      .setTitle("Welcome to HavannaMC!")
      .setDescription(
        `${member}\n\nWelcome to **HavannaMC**!\nYou are our **#${member.guild.memberCount}** member!\n\n**Server IP:** \`${serverIp}\``
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true }))
      .setImage("https://cdn.discordapp.com/attachments/1578868210495656070/1578917869566169268/Gemini_Generated_Image_s9v2tcs9v2tcs9v2.jpg?ex=6b15f15a&is=6b149fda&hm=f8e89a57a78ce929f3d804123abfcaada2f9f0121eeef6896b4f59b5ae9162e6&")
      .setTimestamp();

    channel
      .send({ content: `${member}`, embeds: [embed] })
      .then(async (msg) => {
        await db.set(`wlcmEmbed_${member.guild.id}_${member.id}`, {
          msg: msg.id,
        });
      })
      .catch(() => {});
  } else if (settings.Type === "message") {
    channel
      .send(
        `${member} — Welcome to **HavannaMC** (#${member.guild.memberCount})! IP: \`havannamc.com\``
      )
      .then(async (msg) => {
        await db.set(`wlcmEmbed_${member.guild.id}_${member.id}`, {
          msg: msg.id,
        });
      })
      .catch(() => {});
  } else if (settings.Type === "dm") {
    member.user
      .send(
        `Welcome to **HavannaMC**! IP: \`havannamc.com\``
      )
      .catch(() => {});
  }
};
