const { EmbedBuilder } = require("discord.js");
const { QuickDB } = require("quick.db");
const db = new QuickDB();

module.exports = async (client, member) => {
  const settings = client.conf.Welcome_System;
  const channel = client.channels.cache.get(settings.Channel);

  if (!settings.Enabled || !channel) return;

  const serverIp = client.conf.Settings.Server_IP || "havannamc.com";
  const embedColor = client.conf.Settings.Embed_Color || "#FFC0CB";

  if (settings.Type === "embed") {
    const embed = new EmbedBuilder()
      .setColor(embedColor)
      .setAuthor({
        name: "HavannaMC Network",
        iconURL: member.guild.iconURL({ dynamic: true }),
      })
      .setTitle("Dobrodošao na HavannaMC!") // Ili: "Welcome to HavannaMC!"
      .setDescription(
        `Pozdrav ${member}, drago nam je što si se pridružio našoj zajednici!\n` +
        `Prije nego što započneš svoju avanturu, obavezno pročitaj pravila servera.`
      )
      .addFields(
        {
          name: "🌐 Server IP",
          value: `\`${serverIp}\``,
          inline: true,
        },
        {
          name: "👥 Član po redu",
          value: `**#${member.guild.memberCount}**`,
          inline: true,
        },
        {
          name: "🎮 Verzija",
          value: "`1.8 - 1.21+`", // Prilagodi verzijama tvog servera
          inline: true,
        }
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 256 }))
      .setImage(
        "https://cdn.discordapp.com/attachments/1578868210495656070/1578917869566169268/Gemini_Generated_Image_s9v2tcs9v2tcs9v2.jpg?ex=6b15f15a&is=6b149fda&hm=f8e89a57a78ce929f3d804123abfcaada2f9f0121eeef6896b4f59b5ae9162e6&"
      )
      .setFooter({
        text: `ID korisnika: ${member.id}`,
        iconURL: member.user.displayAvatarURL({ dynamic: true }),
      })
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
        `👋 Dobrodošao ${member} na **HavannaMC**! Ti si naš **#${member.guild.memberCount}** član.\n` +
        `🌐 **IP:** \`${serverIp}\``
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
        `👋 Dobrodošao na **HavannaMC**!\n` +
        `Poveži se na server putem IP adrese: \`${serverIp}\``
      )
      .catch(() => {});
  }
};
