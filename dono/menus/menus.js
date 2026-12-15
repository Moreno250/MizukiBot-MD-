const fs = require('fs')
const colors = require('colors')
const path = require('path')
const chalk = require('chalk')

const menu = (NomeDoBot, pushname, pingVelo, versionBaileys, uptimeBot, time2, prefix, dataSattz, NickDono, horaSattz, sender) => {
return `❄️ 𝐘𝐮𝐦𝐞𝐦𝐢𝐳𝐮𝐤𝐢 夢月 ❄️
૮ ˶ᵔ ᵕ ᵔ˶ ა • 𝐇𝐨 𝐇𝐨 𝐇𝐨 🎅🏻
「⭐」 𝐈𝐍𝐅𝐎-𝐁𝐎𝐓/𝐃𝐎𝐍𝐎 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━━┓
┃ *Oiê ${pushname} ${time2} 𝜗𝜚*
┃ᰔִ໋🎀˚ *ᑲ᥆𝗍:* ${NomeDoBot}
┃ᰔִ໋🎀˚ *ᥙsᥱr:* @${sender.split("@")[0]}
┃ᰔִ໋🎀˚ *ძ᥆ᥒ᥆:* ${NickDono}
┃ᰔ.🎀˚ *⍴rᥱ𝖿і᥊᥆:* ${prefix}
┃ᰔִ໋🎀˚ *᥎ᥱrsᥲ̃᥆:* v7.0.0-1pen-Beta
┃ᰔ.໋🎀˚ *һ᥆rᥲ:* ${horaSattz}
┃ᰔִ໋🎀˚ *ᥙ⍴𝗍іmᥱ:* ${uptimeBot}
┃ᰔִ໋🎀˚ *ᑲᥲіᥣᥱᥡs ᥎ᥱrsі᥆ᥒ:* ${versionBaileys}
┃ᰔִ໋🎀˚ *⍴іᥒg:* ${pingVelo}
┗֘━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┛

「⭐」 𝐌𝐄𝐔𝐒 𝐌𝐄𝐍𝐔𝐒 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┓
┃ 🔔 ${prefix}MenuDono
┃ ⭐ ${prefix}MenuAdm
┃ 🍪 ${prefix}NoPrefix
┃ 🕯️ ${prefix}Brincadeiras
┃ 🧦 ${prefix}MenuCoins
┃ 🍬 ${prefix}Alteradores
┃ 🔔 ${prefix}MenuLogos
┃ ⭐ ${prefix}MenuBaixar
┃ 🍪 ${prefix}MenuFig
┃ 🕯️ ${prefix}MenuAnime
┃ 🧦 ${prefix}MenuHentai
┗֘━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┛

「⭐」 𝐏𝐄𝐒𝐐𝐔𝐈𝐒𝐀𝐒 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┓
┃ 🔔 ${prefix}Gemini "pesquisa"
┃ ⭐ ${prefix}Gpt "pesquisa"
┃ 🍪 ${prefix}Mizuki "pesquisa"
┃ 🕯️ ${prefix}Ytstalk @usuario
┃ 🧦 ${prefix}Tiktok_Stalker @usuario
┃ 🍬 ${prefix}Roblox_Stalker @usuario
┃ 🔔 ${prefix}AnimeInfo "nome"
┃ ⭐ ${prefix}PlayStore "nome"
┃ 🍪 ${prefix}Pinterest "titulo"
┃ 🕯️ ${prefix}Pinvid "título"
┃ 🧦 ${prefix}Tiktok "Tema"
┃ 🍬 ${prefix}Letras "musica"
┃ 🔔 ${prefix}Dicionário "Palavra"
┃ ⭐ ${prefix}Noticias
┃ 🍪 ${prefix}Movie "filme"
┃ 🕯️ ${prefix}Livro "nome"
┃ 🧦 ${prefix}Wikipedia "nome"
┃ 🍬 ${prefix}Anime "nome"
┃ 🔔 ${prefix}Clima "City"
┗֘━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━┛

「⭐」 𝐈𝐍𝐅𝐎𝐑𝐌𝐀𝐂̧𝐎̃𝐄𝐒 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┓
┃ 🔔 ${prefix}Ping "velocidade"
┃ ⭐ ${prefix}Suporte "bot suporte"
┃ 🍪 ${prefix}Dono "meu dono"
┃ 🕯️ ${prefix}Infobot "minhas info"
┃ 🧦 ${prefix}Criador "meu criador"
┃ 🍬 ${prefix}Avisos "aviso da bot"
┃ 🔔 ${prefix}InfoBv "tutorial BemVindo"
┃ ⭐ ${prefix}InfoListaNegra "tutorial ListaNegra"
┗֘━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━┛

「⭐」 𝐀𝐋𝐄𝐀𝐓𝐎́𝐑𝐈𝐎𝐒 「⭐」

┏═•❅･ﾟ✦*･ﾟ| ⊰❄️⊱ |ﾟ･*✦ﾟ･❅•═┓
┃ 🔔 ${prefix}GptVideo "tema"
┃ ⭐ ${prefix}GerarLink "midia"
┃ 🍪 ${prefix}Perfil "informações"
┃ 🕯️ ${prefix}Calcular "1 + 1"
┃ 🧦 ${prefix}Signo "leao"
┃ 🍬 ${prefix}Afk "texto"
┃ 🔔 ${prefix}WasTalk "5599xxx"
┃ ⭐ ${prefix}FazerNick "nome"
┃ 🍪 ${prefix}Signo "virgem"
┃ 🕯️ ${prefix}Listavip
┃ 🧦 ${prefix}Metadinha "imagens"
┃ 🍬 ${prefix}PlayStore "app"
┃ 🔔 ${prefix}Alugar
┃ ⭐ ${prefix}PrintSite "link"
┃ 🍪 ${prefix}Cep "cep"
┃ 🕯️ ${prefix}Admins "chama todos"
┃ 🧦 ${prefix}Tabela
┃ 🍬 ${prefix}Brasileirao
┃ 🔔 ${prefix}Bug "relatar o erro"
┃ ⭐ ${prefix}Dono
┃ 🍪 ${prefix}Sugestao "sugestão"
┃ 🕯️ ${prefix}TagMe
┃ 🧦 ${prefix}Apr
┃ 🍬 ${prefix}QrCode "Marcar Imagem"
┃ 🔔 ${prefix}Digit
┃ ⭐ ${prefix}Papof
┃ 🍪 ${prefix}Hd "Marcar Imagem"
┃ 🕯️ ${prefix}futebol
┃ 🧦 ${prefix}idade
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━┛`;
};

exports.menu = menu;

// MENU DE ADMINISTRADORES 

const adms = (NomeDoBot, pushname, pingVelo, versionBaileys, uptimeBot, time2, prefix, dataSattz, NickDono, horaSattz, sender) => { 
 
// NÃO APAGUE ESSE ${prefix}, não coloque nada ${dentro assim} ISSO SÃO DEFINIÇÕES QUE ESTÁ PUXANDO DO settings.json, da pasta dono, só pode altera a base de tudo, menos as definições, só se quiser apagar a definição completa. 

	return `❄️ 𝐘𝐮𝐦𝐞𝐦𝐢𝐳𝐮𝐤𝐢 夢月 ❄️
૮ ˶ᵔ ᵕ ᵔ˶ ა • 𝐇𝐨 𝐇𝐨 𝐇𝐨 🎅🏻
「⭐」 𝐈𝐍𝐅𝐎-𝐁𝐎𝐓/𝐃𝐎𝐍𝐎 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ *Oiê ${pushname} ${time2} 𝜗𝜚*
┃ᰔִ໋🎀˚ *ᑲ᥆𝗍:* ${NomeDoBot}
┃ᰔִ໋🎀˚ *ᥙsᥱr:* @${sender.split("@")[0]}
┃ᰔִ໋🎀˚ *ძ᥆ᥒ᥆:* ${NickDono}
┃ᰔִ໋🎀˚ *⍴rᥱ𝖿і᥊᥆:* ${prefix}
┃ᰔִ໋🎀˚ *᥎ᥱrsᥲ̃᥆:* v7.0.0-1-pen-Beta
┃ᰔִ໋🎀˚ *һ᥆rᥲ:* ${horaSattz}
┃ᰔִ໋🎀˚ *ᥙ⍴𝗍іmᥱ:* ${uptimeBot}
┃ᰔִ໋🎀˚ *ᑲᥲіᥣᥱᥡs ᥎ᥱrsі᥆ᥒ:* ${versionBaileys}
┃ᰔִ໋🎀˚ *⍴іᥒg:* ${pingVelo}
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━┛

「⭐」 𝐁𝐀𝐍𝐈𝐌𝐄𝐍𝐓𝐎𝐒 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━━┓
┃ 🔔 ${prefix}ListaNegra "numero"
┃ ⭐ ${prefix}TirarDaLista "numero"
┃ 🍪 ${prefix}ListaNegraG "numero"
┃ 🕯️ ${prefix}TirarDaListaG "numero"
┃ 🧦 ${prefix}Ban "(@)1/+Users"
┃ 🍬 ${prefix}Band "marcar"
┃ 🔔 ${prefix}ListBan "lista"
┃ ⭐ ${prefix}Kick "remover"
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┛

「⭐」 𝐆𝐄𝐑𝐄𝐍𝐂𝐈𝐀𝐑 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┓
┃ 🔔 ${prefix}SoAdm "ignora"
┃ ⭐ ${prefix}Adv "marcar"
┃ 🍪 ${prefix}VerAdv "marcar"
┃ 🕯️ ${prefix}RmAdv "marcar"
┃ 🧦 ${prefix}RemoveAllAdv "marcar"
┃ 🍬 ${prefix}Promover "marcar"
┃ 🔔 ${prefix}Rebaixar "marcar"
┃ ⭐ ${prefix}Mute "marcar"
┃ 🍪 ${prefix}DesMute "marcar"
┃ 🕯️ ${prefix}ToTag "mencionar"
┃ 🧦 ${prefix}Marcar "marca todos"
┃ 🍬 ${prefix}HideTag "marcação"
┃ 🔔 ${prefix}Recrutar "número"
┃ ⭐ ${prefix}Grupo "f/a"
┃ 🍪 ${prefix}Atividades "grupo"
┃ 🕯️ ${prefix}Status "infos"
┃ 🧦 ${prefix}Limpar "texto"
┃ 🍬 ${prefix}NomeGp "nome"
┃ 🔔 ${prefix}DescGp "descrição"
┃ ⭐ ${prefix}FotoGp "foto"
┃ 🍪 ${prefix}LinkGp "url"
┃ 🕯️ ${prefix}GrupoInfo "infos"
┃ 🧦 ${prefix}CriarTabela "escreva"
┃ 🍬 ${prefix}TabelaGp "infos"
┃ 🔔 ${prefix}SetHorario "00:00 06:00"
┃ ⭐ ${prefix}DelHorario "deletar"
┃ 🍪 ${prefix}OnHorario "ativar"
┃ 🕯️ ${prefix}OffHorario "desativar"
┃ 🧦 ${prefix}ListHorarios
┃ 🍬 ${prefix}RgFigu "cmd"
┃ 🔔 ${prefix}DelFigu "figu"
┃ ⭐ ${prefix}ListFigus
┃ 🍪 ${prefix}LegendaEstrangeiro "msg"
┃ 🕯️ ${prefix}LegendaBv "digite-algo"
┃ 🧦 ${prefix}LegendaBv2 "digite-algo"
┃ 🍬 ${prefix}LegendaSaiu "digite-algo"
┃ 🔔 ${prefix}LegendaSaiu2 "digite-algo"
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━┛

「⭐」 𝐀𝐓𝐈𝐕𝐀𝐂̧𝐎̃𝐄𝐒 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ 🔔 ${prefix}AntiLink "1 / 0"
┃ ⭐ ${prefix}AntiLinkGp "1 / 0"
┃ 🍪 ${prefix}AntiMeta "1 / 0"
┃ 🕯️ ${prefix}AntiCanal " / "
┃ 🧦 ${prefix}AntiSpam "1 / 0"
┃ 🍬 ${prefix}AntiStatus "1 / 0"
┃ 🔔 ${prefix}AntiSticker "1 / 0"
┃ ⭐ ${prefix}AntiPalavra "1 / 0"
┃ 🍪 ${prefix}AntiCtt "1 / 0"
┃ 🕯️ ${prefix}AntiVideo "1 / 0"
┃ 🧦 ${prefix}AntiImg "1 / 0"
┃ 🍬 ${prefix}AntiAudio "1 / 0"
┃ 🔔 ${prefix}X9 "1 / 0"
┃ ⭐ ${prefix}AutoRepo "1 / 0"
┃ 🍪 ${prefix}BemVindo "1 / 0"
┃ 🕯️ ${prefix}BemVindo2 "1 / 0"
┃ 🧦 ${prefix}ModoIA "1 / 0"
┃ 🍬 ${prefix}AutoFigu "1 / 0"
┃ 🔔 ${prefix}AntiPalavrão "1 / 0"
┃ ⭐ ${prefix}antipagamento "1 / 0"
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━┛`;
};

exports.adms = adms;

// MENU DE DONO

const menudono = (NomeDoBot, pushname, pingVelo, versionBaileys, uptimeBot, time2, prefix, dataSattz, NickDono, horaSattz, sender) => {
	
// NÃO APAGUE ESSE ${prefix}, não coloque nada ${dentro assim} ISSO SÃO DEFINIÇÕES QUE ESTÁ PUXANDO DO settings.json, da pasta dono, só pode alterar ele tod0, menos as definições, só se quiser apagar a definição completa. 	

return `❄️ 𝐘𝐮𝐦𝐞𝐦𝐢𝐳𝐮𝐤𝐢 夢月 ❄️
૮ ˶ᵔ ᵕ ᵔ˶ ა • 𝐇𝐨 𝐇𝐨 𝐇𝐨 🎅🏻
「⭐」 𝐈𝐍𝐅𝐎-𝐁𝐎𝐓/𝐃𝐎𝐍𝐎 「⭐」

┏┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┓
┃ *Oiê ${pushname} ${time2} 𝜗𝜚*
┃ᰔִ໋🎀˚ *ᑲ᥆𝗍:* ${NomeDoBot}
┃ᰔִ໋🎀˚ *ᥙsᥱr:* @${sender.split("@")[0]}
┃ᰔִ໋🎀˚ *ძ᥆ᥒ᥆:* ${NickDono}
┃ᰔִ໋🎀˚ *⍴rᥱ𝖿і᥊᥆:* ${prefix}
┃ᰔִ໋🎀˚ *᥎ᥱrsᥲ̃᥆:* v7.0.0-1-pen-Beta
┃ᰔִ໋🎀˚ *һ᥆rᥲ:* ${horaSattz}
┃ᰔִ໋🎀˚ *ᥙ⍴𝗍іmᥱ:* ${uptimeBot}
┃ᰔִ໋🎀˚ *ᑲᥲіᥣᥱᥡs ᥎ᥱrsі᥆ᥒ:* ${versionBaileys}
┃ᰔִ໋🎀˚ *⍴іᥒg:* ${pingVelo}
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━┛

「⭐」 𝐂𝐎𝐌𝐀𝐍𝐃𝐎𝐒 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ 🔔 ${prefix}listagp "grupos"
┃ ⭐ ${prefix}ativo "presente"
┃ 🍪 ${prefix}ausente "fale-oq-faz"
┃ 🕯️ ${prefix}clonar "rouba ft"
┃ 🧦 ${prefix}bcgp "tm-pv"
┃ 🍬 ${prefix}transmissão "tm-gps"
┃ 🔔 ${prefix}fotomenu "marcar-image"
┃ ⭐ ${prefix}fotobot "foto do bot"
┃ 🍪 ${prefix}descriçãogp "digite-algo"
┃ 🕯️ ${prefix}setprefix "prefixo-novo"
┃ 🧦 ${prefix}setkey "info"
┃ 🍬 ${prefix}setkeyinfo
┃ 🔔 ${prefix}serpremium "recurso"
┃ ⭐ ${prefix}addpremium "marcar"
┃ 🍪 ${prefix}delpremium "marcar"
┃ 🕯️ ${prefix}blockcmd "comandos"
┃ 🧦 ${prefix}unblockcmd "comandos"
┃ 🍬 ${prefix}rg_aluguel "30d / 24h"
┃ 🔔 ${prefix}rm_aluguel
┃ ⭐ ${prefix}renovar_aluguel
┃ 🍪 ${prefix}lista_aluguel
┃ 🕯️ ${prefix}rgcmd "semprefixo cmdreal"
┃ 🧦 ${prefix}delcmd "sem prefixo"
┃ 🍬 ${prefix}noprefix
┃ 🔔 ${prefix}dono1
┃ ⭐ ${prefix}dono2
┃ 🍪 ${prefix}dono3
┃ 🕯️ ${prefix}dono4
┃ 🧦 ${prefix}dono5
┃ 🍬 ${prefix}dono6
┃ 🔔 ${prefix}configurar-bot
┃ ⭐ ${prefix}limparqr
┃ ⛄  ${prefix}avisosauto 22:10/off
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━┛

「⭐」 𝐀𝐓𝐈𝐕𝐀𝐂̧𝐎̃𝐄𝐒 「⭐」

━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ 🔔 ${prefix}antipalavrão "1 / 0"
┃ ⭐ ${prefix}antiligar "1 / 0"
┃ 🍪 ${prefix}addpalavra "palavrão"
┃ 🕯️ ${prefix}delpalavra "palavrão"
┃ 🧦 ${prefix}antipv "1 / 0"
┃ 🍬 ${prefix}antipv2 "1 / 0"
┃ 🔔 ${prefix}antipv3 "1 / 0"
┃ ⭐ ${prefix}bangp
┃ 🍪 ${prefix}unbangp
┃ 🕯️ ${prefix}manutencao "1 / 0"
┃ 🧦 ${prefix}console
┃ 🍬 ${prefix}Aluguel
┃ 🔔 ${prefix}Aluguel_global "1 / 0"
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━┛`;
};

exports.menudono = menudono;

// MENU DE ALTERAR ÁUDIOS E VÍDEOS

const alteradores = (NomeDoBot, pushname, pingVelo, versionBaileys, uptimeBot, time2, prefix, dataSattz, NickDono, horaSattz, sender) => {

// NÃO APAGUE ESSE ${prefix}, não coloque nada ${dentro assim} ISSO SÃO DEFINIÇÕES QUE ESTÁ PUXANDO DO settings.json, da pasta dono, só pode altera a base de tudo, menos as definições, só se quiser apagar a definição completa. 

return `❄️ 𝐘𝐮𝐦𝐞𝐦𝐢𝐳𝐮𝐤𝐢 夢月 ❄️
૮ ˶ᵔ ᵕ ᵔ˶ ა • 𝐇𝐨 𝐇𝐨 𝐇𝐨 🎅🏻
「⭐」 𝐈𝐍𝐅𝐎-𝐁𝐎𝐓/𝐃𝐎𝐍𝐎 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ *Oiê ${pushname} ${time2} 𝜗𝜚*
┃ᰔִ໋🎀˚ *ᑲ᥆𝗍:* ${NomeDoBot}
┃ᰔִ໋🎀˚ *ᥙsᥱr:* @${sender.split("@")[0]}
┃ᰔִ໋🎀˚ *ძ᥆ᥒ᥆:* ${NickDono}
┃ᰔִ໋🎀˚ *⍴rᥱ𝖿і᥊᥆:* ${prefix}
┃ᰔִ໋🎀˚ *᥎ᥱrsᥲ̃᥆:* v7.0.0-O-pen-Beta
┃ᰔִ໋🎀˚ *һ᥆rᥲ:* ${horaSattz}
┃ᰔִ໋🎀˚ *ᥙ⍴𝗍іmᥱ:* ${uptimeBot}
┃ᰔִ໋🎀˚ *ᑲᥲіᥣᥱᥡs ᥎ᥱrsі᥆ᥒ:* ${versionBaileys}
┃ᰔִ໋🎀˚ *⍴іᥒg:* ${pingVelo}
┗֘┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━┛

「⭐」 𝐀𝐔𝐃𝐈𝐎𝐒 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ 🔔 ${prefix}videolento "marcar"
┃ ⭐ ${prefix}videorapido "marcar"
┃ 🍪 ${prefix}videocontrario "marcar"
┃ 🕯️ ${prefix}audiolento "marcar"
┃ 🧦 ${prefix}audiorapido "marcar"
┃ 🍬 ${prefix}grave "marcar"
┃ 🔔 ${prefix}grave2 "marcar"
┃ ⭐ ${prefix}esquilo "marcar"
┃ 🍪 ${prefix}estourar "marcar"
┃ 🕯️ ${prefix}bass "marcar"
┃ 🧦 ${prefix}bass2 "marcar"
┃ 🍬 ${prefix}vozmenino "marcar"
┃ 🔔 ${prefix}audioreverse "marcar"
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━┛

「⭐」 𝐕𝐈𝐃𝐄𝐎𝐒 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ 🔔 ${prefix}cortarvideo "marcar"
┃ ⭐ ${prefix}videotodoc "marcar"
┃ 🍪 ${prefix}videocontrario "marcar"
┃ 🕯️ ${prefix}videorapido "marcar"
┃ 🧦 ${prefix}videopretobranco "marcar"
┃ 🍬 ${prefix}videotext "marcar"
┃ 🔔 ${prefix}videobordas "marcar"
┃ ⭐ ${prefix}videoframes "marcar"
┃ 🍪 ${prefix}videoespelhado "marcar"
┃ 🕯️ ${prefix}videobrilho "marcar"
┃ 🧦 ${prefix}videoflip "marcar"
┃ 🍬 ${prefix}videorotate "marcar"
┃ 🔔 ${prefix}videoreverseaudio "marcar"
┃ ⭐ ${prefix}videoareia "marcar"
┃ 🍪 ${prefix}videodesfoque "marcar"
┃ 🕯️ ${prefix}videolento "marcar"
┃ 🧦 ${prefix}videograve "marcar"
┃ 🍬 ${prefix}videovozmenino "marcar"
┃ 🔔 ${prefix}videobass "marcar"
┃ ⭐ ${prefix}videoestourado "marcar"
┃ 🍪 ${prefix}videoesquilo "marcar"
┃ 🕯️ ${prefix}videoreverb "marcar"
┃ 🧦 ${prefix}videotremolo "marcar"
┃ 🍬 ${prefix}videoeco "marcar"
┃ 🔔 ${prefix}videodistorcao "marcar"
┃ ⭐ ${prefix}videopixelizado "marcar"
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━┛`;
};

exports.alteradores = alteradores;

const brincadeiras = (NomeDoBot, pushname, pingVelo, versionBaileys, uptimeBot, time2, prefix, dataSattz, NickDono, horaSattz, sender) => {

// NÃO APAGUE ESSE ${prefix}, não coloque nada ${dentro assim} ISSO SÃO DEFINIÇÕES QUE ESTÁ PUXANDO DO settings.json, da pasta dono, só pode altera a base de tudo, menos as definições, só se quiser apagar a definição completa. 

return `❄️ 𝐘𝐮𝐦𝐞𝐦𝐢𝐳𝐮𝐤𝐢 夢月 ❄️
૮ ˶ᵔ ᵕ ᵔ˶ ა • 𝐇𝐨 𝐇𝐨 𝐇𝐨 🎅🏻
「⭐」 𝐈𝐍𝐅𝐎-𝐁𝐎𝐓/𝐃𝐎𝐍𝐎 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ *Oiê ${pushname} ${time2} 𝜗𝜚*
┃ᰔִ໋🎀˚ *ᑲ᥆𝗍:* ${NomeDoBot}
┃ᰔִ໋🎀˚ *ᥙsᥱr:* @${sender.split("@")[0]}
┃ᰔִ໋🎀˚ *ძ᥆ᥒ᥆:* ${NickDono}
┃ᰔִ໋🎀˚ *⍴rᥱ𝖿і᥊᥆:* ${prefix}
┃ᰔִ໋🎀˚ *᥎ᥱrsᥲ̃᥆:* v7.0.1-Open-Beta
┃ᰔִ໋🎀˚ *һ᥆rᥲ:* ${horaSattz}
┃ᰔִ໋🎀˚ *ᥙ⍴𝗍іmᥱ:* ${uptimeBot}
┃ᰔִ໋🎀˚ *ᑲᥲіᥣᥱᥡs ᥎ᥱrsі᥆ᥒ:* ${versionBaileys}
┃ᰔִ໋🎀˚ *⍴іᥒg:* ${pingVelo}
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━┛

「⭐」 𝐁𝐑𝐈𝐍𝐂𝐀𝐃𝐄𝐈𝐑𝐀𝐒 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ 🔔 ${prefix}gay "marca (@)"
┃ ⭐ ${prefix}feio "marca (@)"
┃ 🍪 ${prefix}corno "marca (@)"
┃ 🕯️ ${prefix}vesgo "marca (@)"
┃ 🧦 ${prefix}bebado "marca (@)"
┃ 🍬 ${prefix}gostoso "marca (@)"
┃ 🔔 ${prefix}gostosa "marca (@)"
┃ ⭐ ${prefix}beijo "marca (@)"
┃ 🍪 ${prefix}comer "marca (@)"
┃ 🕯️ ${prefix}fuder "marca (@)"
┃ 🧦 ${prefix}matar "marca (@)"
┃ 🍬 ${prefix}tapa "marca (@)"
┃ 🔔 ${prefix}chute "marca (@)"
┃ ⭐ ${prefix}dogolpe "marca (@)"
┃ 🍪 ${prefix}nazista "marca (@)"
┃ 🕯️ ${prefix}chance (fale algo)
┃ 🧦 ${prefix}casal "dupla"
┃ 🍬 ${prefix}ppp
┃ 🔔 ${prefix}ppt
┃ ⭐ ${prefix}safado "marca (@)"
┃ 🍪 ${prefix}abraco "marca (@)"
┃ 🕯️ ${prefix}carinho "marca (@)
┃ 🧦 ${prefix}puta "marca (@)
┃ 🍬 ${prefix}fiel
┃ 🔔 ${prefix}infiel
┃ 🕯️ ${prefix}jogodavelha
┃ ⭐ ${prefix}resetarvelha
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┛

┏═•❅･ﾟ✦*･ﾟ| ⊰❄️⊱ |ﾟ･*✦ﾟ･❅•═┓
┃ 🔔 ${prefix}gay "marca (@)"
┃ ⭐ ${prefix}feio "marca (@)"
┃ 🍪 ${prefix}corno "marca (@)"
┃ 🕯️ ${prefix}vesgo "marca (@)"
┃ 🧦 ${prefix}bebado "marca (@)"
┃ 🍬 ${prefix}gostoso "marca (@)"
┃ 🔔 ${prefix}gostosa "marca (@)"
┃ ⭐ ${prefix}beijo "marca (@)"
┃ 🍪 ${prefix}comer "marca (@)"
┃ 🕯️ ${prefix}fuder "marca (@)"
┃ 🧦 ${prefix}matar "marca (@)"
┃ 🍬 ${prefix}tapa "marca (@)"
┃ 🔔 ${prefix}chute "marca (@)"
┃ ⭐ ${prefix}dogolpe "marca (@)"
┃ 🍪 ${prefix}nazista "marca (@)"
┃ 🕯️ ${prefix}chance (fale algo)
┃ 🧦 ${prefix}casal "dupla"
┃ 🍬 ${prefix}ppp
┃ 🔔 ${prefix}ppt
┃ 🔔 ${prefix}forca
┃ 🧦 ${prefix}rfc
┗֘═•❅･ﾟ✦*･ﾟ| ⊰❄️⊱ |ﾟ･*✦ﾟ･❅•═┛

「⭐」 𝐑𝐀𝐍𝐊𝐈𝐍𝐆 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ 🔔 ${prefix}rankgay "melhores"
┃ ⭐ ${prefix}rankgado "melhores"
┃ 🍪 ${prefix}rankcorno "melhores"
┃ 🕯️ ${prefix}rankgostoso "melhores"
┃ 🧦 ${prefix}rankgostosa "melhores"
┃ 🍬 ${prefix}ranknazista "melhores"
┃ 🔔 ${prefix}rankotakus "melhores"
┃ ⭐ ${prefix}rankpau "melhores"
┃ 🍪 ${prefix}rankdev "melhores"
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┛

「⭐」 𝐖𝐄𝐁-𝐅𝐀𝐌𝐈𝐋𝐈𝐀 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ 🔔 ${prefix}namorar
┃ 🔔 ${prefix}terminar
┃ 🔔 ${prefix}divórciar
┃ 🔔 ${prefix}cancelarpedido
┃ 🔔 ${prefix}minhadupla
┃ 🔔 ${prefix}dupla
┃ 🔔 ${prefix}criar_familia
┃ 🔔 ${prefix}deletar_familia
┃ 🔔 ${prefix}sair_familia
┃ 🔔 ${prefix}minha_familia
┃ 🔔 ${prefix}aceitar_adocao
┃ 🔔 ${prefix}adotar
┃ 🔔 ${prefix}expulsar_filho
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┛`;
};

exports.brincadeiras = brincadeiras;


const menubaixar = (NomeDoBot, pushname, pingVelo, versionBaileys, uptimeBot, time2, prefix, dataSattz, NickDono, horaSattz, sender) => { 

return `┏━━━ ༺⭐༻ ━━━┓
┃ ⭐ • 𝐃𝐎𝐖𝐍𝐋𝐎𝐀𝐃𝐒 •【🎁】
┗━━━ ༺⭐༻ ━━━┛
╎
┏┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ 🔔 ${prefix}play "nome / url"
┃ ⭐ ${prefix}ytmp3 "nome / url"
┃ 🍪 ${prefix}play_video "nome"
┃ 🕯️ ${prefix}play_video2 "nome"
┃ 🧦 ${prefix}play_doc "nome"
┃ 🍬 ${prefix}multidl "link"
┃ 🔔 ${prefix}tiktok "tema/url"
┃ ⭐ ${prefix}tiktok_audio "link"
┃ 🍪 ${prefix}tiktok_video "link"
┃ 🕯️ ${prefix}tiktok_img "link"
┃ 🧦 ${prefix}tiktokdl "link"
┃ 🍬 ${prefix}Face_Video "link"
┃ 🔔 ${prefix}Face_Audio "link"
┃ ⭐ ${prefix}instagram "link"
┃ 🍪 ${prefix}insta_video "link"
┃ 🕯️ ${prefix}insta_foto "link"
┃ 🧦 ${prefix}Kwai_Video "link"
┃ 🍬 ${prefix}letras "nome"
┃ 🔔 ${prefix}deezer "nome"
┃ ⭐ ${prefix}spotify "nome"
┃ 🍪 ${prefix}twitter_video "link"
┃ 🕯️ ${prefix}youtube "link"
┃ 🧦 ${prefix}pinterest "nome"
┃ 🍬 ${prefix}pinterest2 "nome"
┃ 🔔 ${prefix}pinterest3 "nome"
┃ 🍪 ${prefix}pinvid "nome"
┃ 🕯️ ${prefix}shazam "marcar audio"
┃ 🧦 ${prefix}Gerarlink "Marcar vídeo"
┃ 🍬 ${prefix}Qrcode "link/txt"
┃ 🔔 ${prefix}mediafire "link"
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┛
`;
};

exports.menubaixar = menubaixar;

const menufig = (NomeDoBot, pushname, pingVelo, versionBaileys, uptimeBot, time2, prefix, dataSattz, NickDono, horaSattz, sender) => {

// NÃO APAGUE ESSE ${prefix}, não coloque nada ${dentro assim} ISSO SÃO DEFINIÇÕES QUE ESTÁ PUXANDO DO settings.json, da pasta dono, só pode altera a base de tudo, menos as definições, só se quiser apagar a definição completa. 

return `╔═══════ ❄️ ═══════╗
┃ ⭐ • 𝐅𝐈𝐆𝐔𝐑𝐈𝐍𝐇𝐀𝐒 •【🎁】
╚═══════ ❄️ ═══════╝
╎
┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ 🔔 ${prefix}rename "sticker"
┃ 🔔 ${prefix}take "sticker"
┃ 🔔 ${prefix}rgtake "sticker"
┃ 🔔 ${prefix}rntake "sticker"
┃ 🔔 ${prefix}fsticker "marcar-foto"
┃ 🔔 ${prefix}sticker "marcar-foto"
┃ 🔔 ${prefix}toimg "sticker"
┃ 🔔 ${prefix}togif "sticker"
┃ 🔔 ${prefix}brat "texto"
┃ 🔔 ${prefix}qc "texto"
┃ 🔔 ${prefix}ttp "texto"
┃ 🔔 ${prefix}attp "texto"
┃ 🔔 ${prefix}attp1 "texto"
┃ 🔔 ${prefix}attp2 "texto"
┃ 🔔 ${prefix}attp3 "texto"
┃ 🔔 ${prefix}attp4 "texto"
┃ 🔔 ${prefix}attp5 "texto"
┃ 🔔 ${prefix}attp6 "texto"
┃ 🔔 ${prefix}attp7 "texto"
┃ 🔔 ${prefix}attp8 "texto"
┃ 🔔 ${prefix}attp9 "texto"
┃ 🔔 ${prefix}attp10 "texto"
┃ 🔔 ${prefix}attp11 "texto"
┃ 🔔 ${prefix}attp12 "texto"
┃ 🔔 ${prefix}attp13 "texto"
┃ 🔔 ${prefix}attp14 "texto"
┃ 🔔 ${prefix}attp15 "texto"
┃ 🔔 ${prefix}figurinhas "1/10"
┃ 🔔 ${prefix}figu_emoji
┃ 🔔 ${prefix}figu_flork
┃ 🔔 ${prefix}figu_coreana
┃ 🔔 ${prefix}figu_bebe
┃ 🔔 ${prefix}figu_animais
┃ 🔔 ${prefix}figu_desenho
┃ 🔔 ${prefix}figu_raiva
┃ 🔔 ${prefix}figu_engracadas
┃ 🔔 ${prefix}figu_roblox
┃ 🔔 ${prefix}figu_anime
┃ 🔔 ${prefix}figu_ale
┃ 🔔 ${prefix}figu_memes
┃ 🔔 ${prefix}figsom
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┛
`;
};

exports.menufig = menufig;


const menucoins = (NomeDoBot, pushname, pingVelo, versionBaileys, uptimeBot, time2, prefix, dataSattz, NickDono, horaSattz, sender) => {

// NÃO APAGUE ESSE ${prefix}, não coloque nada ${dentro assim} ISSO SÃO DEFINIÇÕES QUE ESTÁ PUXANDO DO settings.json, da pasta dono, só pode altera a base de tudo, menos as definições, só se quiser apagar a definição completa. 

return `┏━━━ ༺⭐༻ ━━━┓
┃ ⭐ • 𝐂𝐎𝐈𝐍𝐒 •【🎁】
┗━━━ ༺⭐༻ ━━━┛
╎
┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ 🔔 ${prefix}Sorteiocoins
┃ ⭐ ${prefix}Sortcoins
┃ 🍪 ${prefix}Whatmusic
┃ 🕯️ ${prefix}Gartic
┃ 🧦 ${prefix}Quizfutebol
┃ 🍬 ${prefix}Quizanimais
┃ 🔔 ${prefix}Anagrama
┃ ⭐ ${prefix}Enigma
┃ 🍪 ${prefix}Minerar
┃ 🕯️ ${prefix}Minerarcoins
┃ 🧦 ${prefix}Coins
┃ 🍬 ${prefix}Estatisticas
┃ 🔔 ${prefix}Cassino
┃ ⭐ ${prefix}Dadoapostado
┃ 🍪 ${prefix}Slot
┃ 🕯️ ${prefix}Rankcoins
┃ 🧦 ${prefix}duelo
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┛`;
};

exports.menucoins = menucoins;

const menulogo = (NomeDoBot, pushname, pingVelo, versionBaileys, uptimeBot, time2, prefix, dataSattz, NickDono, horaSattz, sender) => {

// NÃO APAGUE ESSE ${prefix}, não coloque nada ${dentro assim} ISSO SÃO DEFINIÇÕES QUE ESTÁ PUXANDO DO settings.json, da pasta dono, só pode altera a base de tudo, menos as definições, só se quiser apagar a definição completa. 

return `
❄️ 𝐘𝐮𝐦𝐞𝐦𝐢𝐳𝐮𝐤𝐢 夢月 ❄️
૮ ˶ᵔ ᵕ ᵔ˶ ა • 𝐇𝐨 𝐇𝐨 𝐇𝐨 🎅🏻
「⭐」 𝐈𝐍𝐅𝐎-𝐁𝐎𝐓/𝐃𝐎𝐍𝐎 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━━┓
┃ *Oiê ${pushname} ${time2} 𝜗𝜚*
┃ᰔִ໋🎀˚ *ᑲ᥆𝗍:* ${NomeDoBot}
┃ᰔִ໋🎀˚ *ᥙsᥱr:* @${sender.split("@")[0]}
┃ᰔִ໋🎀˚ *ძ᥆ᥒ᥆:* ${NickDono}
┃ᰔִ໋🎀˚ *⍴rᥱ𝖿і᥊᥆:* ${prefix}
┃ᰔִ໋🎀˚ *᥎ᥱrsᥲ̃᥆:* v7.0.1-Open-Beta
┃ᰔִ໋🎀˚ *һ᥆rᥲ:* ${horaSattz}
┃ᰔִ໋🎀˚ *ᥙ⍴𝗍іmᥱ:* ${uptimeBot}
┃ᰔִ໋🎀˚ *ᑲᥲіᥣᥱᥡs ᥎ᥱrsі᥆ᥒ:* ${versionBaileys}
┃ᰔִ໋🎀˚ *⍴іᥒg:* ${pingVelo}
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┛

「⭐」 𝐃𝐔𝐀𝐋 𝐋𝐎𝐆𝐎𝐒 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┓
┃ 🔔 ${prefix}deadpool
┃ ⭐ ${prefix}pornhub
┃ 🍪 ${prefix}avengers
┃ 🕯️ ${prefix}marvel
┗֘━━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━┛

「⭐」 𝐋𝐎𝐆𝐎𝐒 「⭐」

┏━━━━•°❅°•| ⊰❄️⊱ |•°❅°•━━━━┓
┃ 🔔 ${prefix}amongus
┃ ⭐ ${prefix}glitch
┃ 🍪 ${prefix}galaxy
┃ 🕯️ ${prefix}glossy
┃ 🧦 ${prefix}dragonfire
┃ 🍬 ${prefix}comics
┃ 🔔 ${prefix}pubgavatar
┃ ⭐ ${prefix}emojimix
┃ 🍪 ${prefix}royal
┃ 🕯️ ${prefix}mascotemetal
┃ 🧦 ${prefix}firework
┃ 🍬 ${prefix}summerbeach
┃ 🔔 ${prefix}cloudsky
┃ ⭐ ${prefix}techstyle
┃ 🍪 ${prefix}watercolor
┃ 🕯️ ${prefix}ligatures
┃ 🧦 ${prefix}graffitistyle
┃ 🍬 ${prefix}frozen
┃ 🔔 ${prefix}colorful
┃ ⭐ ${prefix}balloon
┃ 🍪 ${prefix}multicolor
┃ 🕯️ ${prefix}metal
┃ 🧦 ${prefix}doubleexposure
┃ 🍬 ${prefix}mascoteneon
┃ 🔔 ${prefix}eraser
┃ ⭐ ${prefix}america
┃ 🍪 ${prefix}snow
┃ 🕯️ ${prefix}sunset
┃ 🧦 ${prefix}halloween
┃ 🍬 ${prefix}blood
┃ 🔔 ${prefix}hallobat
┃ ⭐ ${prefix}cemiterio
┃ 🎁 ${prefix}ffavatar
┃ 🦌 ${prefix}vintage3d
┃ ⛄ ${prefix}hollywood
┗֘━━━━━•°✧°•| ⊰🎄⊱ |•°✧°•━━━━┛`;
};

exports.menulogo = menulogo;

const menuanime = (NomeDoBot, pushname, pingVelo, versionBaileys, uptimeBot, time2, prefix, dataSattz, NickDono, horaSattz, sender) => {

// NÃO APAGUE ESSE ${prefix}, não coloque nada ${dentro assim} ISSO SÃO DEFINIÇÕES QUE ESTÁ PUXANDO DO settings.json, da pasta dono, só pode altera a base de tudo, menos as definições, só se quiser apagar a definição completa. 

return `🎄 𝐘𝐮𝐦𝐞𝐦𝐢𝐳𝐮𝐤𝐢 夢月 🎄
૮ ˶ᵔ ᵕ ᵔ˶ ა • 𝐌𝐞𝐫𝐫𝐲 𝐂𝐡𝐫𝐢𝐬𝐭𝐦𝐚𝐬
「🎅🏻」 𝐈𝐍𝐅𝐎-𝐁𝐎𝐓/𝐃𝐎𝐍𝐎 「🎅🏻」

┏━━━━•°✧°•| ⊰🎄⊱ |•°✧°•━━━━┓
┃ *Oiê ${pushname} ${time2} 𝜗𝜚*
┃ᰔִ໋❄️˚ *ᑲ᥆𝗍:* ${NomeDoBot}
┃ᰔִ໋❄️˚ *ᥙsᥱr:* @${sender.split("@")[0]}
┃ᰔִ໋❄️˚ *ძ᥆ᥒ᥆:* ${NickDono}
┃ᰔִ໋❄️˚ *⍴rᥱ𝖿і᥊᥆:* ${prefix}
┃ᰔִ໋❄️˚ *᥎ᥱrsᥲ̃᥆:* v7.0.1-pen-Beta
┃ᰔִ໋❄️˚ *һ᥆rᥲ:* ${horaSattz}
┃ᰔִ໋❄️˚ *ᥙ⍴𝗍іmᥱ:* ${uptimeBot}
┃ᰔִ໋❄️˚ *ᑲᥲіᥣᥱᥡs ᥎ᥱrsі᥆ᥒ:* ${versionBaileys}
┃ᰔִ໋❄️˚ *⍴іᥒg:* ${pingVelo}
┗֘━━━━━•°✧°•| ⊰🎄⊱ |•°✧°•━━━━┛

「🎅🏻」 𝐌𝐄𝐍𝐔 𝐀𝐍𝐈𝐌𝐄𝐒 「🎅🏻」

┏━━━━•°✧°•| ⊰🎄⊱ |•°✧°•━━━━┓
┃ 🎄 ${prefix}akira
┃ ❄️ ${prefix}ana
┃ 🎁 ${prefix}ayuzawa
┃ 🦌 ${prefix}boruto
┃ ⛄ ${prefix}chitoge
┃ 🎄 ${prefix}cosplay
┃ ❄️ ${prefix}deidara
┃ 🎁 ${prefix}eba
┃ 🦌 ${prefix}emilia
┃ ⛄ ${prefix}erza
┃ 🎄 ${prefix}gremory
┃ ❄️ ${prefix}hekel
┃ 🎁 ${prefix}hestia
┃ 🦌 ${prefix}inori
┃ ⛄ ${prefix}isuzu
┃ 🎄 ${prefix}itachi
┃ ❄️ ${prefix}itori
┃ 🎁 ${prefix}jeni
┃ 🦌 ${prefix}kaga
┃ ⛄ ${prefix}kagura
┃ 🎄 ${prefix}kaori
┃ ❄️ ${prefix}kotori
┃ 🎁 ${prefix}kucing
┃ 🦌 ${prefix}kurumi
┃ ⛄ ${prefix}madara
┃ 🎄 ${prefix}mikasa
┃ ❄️ ${prefix}miku
┃ 🎁 ${prefix}minato
┃ 🦌 ${prefix}mobil
┃ ⛄ ${prefix}montor
┃ 🎄 ${prefix}naruto
┃ ❄️ ${prefix}nezuko
┃ 🎁 ${prefix}onepiece
┃ 🦌 ${prefix}pokemon
┃ ⛄ ${prefix}rize
┃ 🎄 ${prefix}rose
┃ ❄️ ${prefix}ryujin
┃ 🎁 ${prefix}sagiri
┃ 🦌 ${prefix}sakura
┃ ⛄ ${prefix}sasuke
┃ 🎄 ${prefix}shina
┃ ❄️ ${prefix}shinka
┃ 🎁 ${prefix}shizuka
┃ 🦌 ${prefix}tanjiro
┃ ⛄ ${prefix}toukachan
┃ 🎄 ${prefix}tsunade
┃ ❄️ ${prefix}waifu
┃ 🎁 ${prefix}wallhp
┃ 🦌 ${prefix}yuki
┃ ⛄ ${prefix}animesearch
┗֘━━━━━•°✧°•| ⊰🎄⊱ |•°✧°•━━━┛`;
};

exports.menuanime = menuanime;

const menu18 = (NomeDoBot, pushname, pingVelo, versionBaileys, uptimeBot, time2, prefix, dataSattz, NickDono, horaSattz, sender) => {

// NÃO APAGUE ESSE ${prefix}, não coloque nada ${dentro assim} ISSO SÃO DEFINIÇÕES QUE ESTÁ PUXANDO DO settings.json, da pasta dono, só pode altera a base de tudo, menos as definições, só se quiser apagar a definição completa. 

return `🎄 𝐘𝐮𝐦𝐞𝐦𝐢𝐳𝐮𝐤𝐢 夢月 🎄
૮ ˶ᵔ ᵕ ᵔ˶ ა • 𝐌𝐞𝐫𝐫𝐲 𝐂𝐡𝐫𝐢𝐬𝐭𝐦𝐚𝐬
「🎅🏻」 𝐈𝐍𝐅𝐎-𝐁𝐎𝐓/𝐃𝐎𝐍𝐎 「🎅🏻」

┏━━━━•°✧°•| ⊰🎄⊱ |•°✧°•━━━━┓
┃ *Oiê ${pushname} ${time2} 𝜗𝜚*
┃ᰔִ໋❄️˚ *ᑲ᥆𝗍:* ${NomeDoBot}
┃ᰔִ໋❄️˚ *ᥙsᥱr:* @${sender.split("@")[0]}
┃ᰔִ໋❄️˚ *ძ᥆ᥒ᥆:* ${NickDono}
┃ᰔִ໋❄️˚ *⍴rᥱ𝖿і᥊᥆:* ${prefix}
┃ᰔִ໋❄️˚ *᥎ᥱrsᥲ̃᥆:* v7.0.1-Open-Beta
┃ᰔִ໋❄️˚ *һ᥆rᥲ:* ${horaSattz}
┃ᰔִ໋❄️˚ *ᥙ⍴𝗍іmᥱ:* ${uptimeBot}
┃ᰔִ໋❄️˚ *ᑲᥲіᥣᥱᥡs ᥎ᥱrsі᥆ᥒ:* ${versionBaileys}
┃ᰔִ໋❄️˚ *⍴іᥒg:* ${pingVelo}
┗֘━━━━━•°✧°•| ⊰🎄⊱ |•°✧°•━━━┛

꧁༺🎅🏻 𝐘𝐀𝐎𝐈 🎅🏻༻꧂

┏━━━━•°✧°•| ⊰🎄⊱ |•°✧°•━━━┓
┃ 🎄 ${prefix}naruto
┃ 🎄 ${prefix}sasuke
┃ 🎄 ${prefix}kakashi
┃ 🎄 ${prefix}jiraya
┃ 🎄 ${prefix}luffy
┃ 🎄 ${prefix}gojo
┃ 🎄 ${prefix}goku
┃ 🎄 ${prefix}vegeta
┃ 🎄 ${prefix}saitama
┃ 🎄 ${prefix}tanjiro
┃ 🎄 ${prefix}todoroki
┗֘━━━━━•°✧°•| ⊰🎄⊱ |•°✧°•━━━┛

「🎅🏻」 𝐇𝐄𝐍𝐓𝐀𝐈 「🎅🏻」

┏━━━━•°✧°•| ⊰🎄⊱ |•°✧°•━━━━┓
┃ 🎄 ${prefix}trap
┃ 🎄 ${prefix}ass
┃ 🎄 ${prefix}blowjob
┃ 🎄 ${prefix}cuckold
┃ 🎄 ${prefix}gangbang
┃ 🎄 ${prefix}ganbganb
┃ 🎄 ${prefix}nekos
┃ 🎄 ${prefix}masturbation
┃ 🎄 ${prefix}pussy
┃ 🎄 ${prefix}boobs
┃ 🎄 ${prefix}yuri
┃ 🎄 ${prefix}zettai
┃ 🎄 ${prefix}kasedaiki
┃ 🎄 ${prefix}hentaip
┃ 🎄 ${prefix}rule34 "tema"
┗֘┗֘━━━━━•°✧°•| ⊰🎄⊱ |•°✧°•━━━┛

「🎅🏻」 𝐏𝐎𝐑𝐍𝐎 「🎅🏻」

┏━━━━•°✧°•| ⊰🎄⊱ |•°✧°•━━━┓
┃ 🎄 ${prefix}amador
┃ 🎄 ${prefix}porno
┃ 🎄 ${prefix}egirlvideo
┃ 🎄 ${prefix}aline
┃ 🎄 ${prefix}carne
┃ 🎄 ${prefix}celestino
┃ 🎄 ${prefix}rute
┃ 🎄 ${prefix}polonesa
┃ 🎄 ${prefix}nega
┃ 🎄 ${prefix}nath
┃ 🎄 ${prefix}meladinha
┃ 🎄 ${prefix}princesa
┃ 🎄 ${prefix}maru
┃ 🎄 ${prefix}marina
┃ 🎄 ${prefix}leticia
┃ 🎄 ${prefix}lay
┃ 🎄 ${prefix}isa
┃ 🎄 ${prefix}isadora
┃ 🎄 ${prefix}giovanna
┃ 🎄 ${prefix}feh
┃ 🎄 ${prefix}clowniac
┃ 🎄 ${prefix}cami
┃ 🎄 ${prefix}brenda
┃ 🎄 ${prefix}belle
┃ 🎄 ${prefix}victoria
┃ 🎄 ${prefix}aninha
┃ 🎄 ${prefix}amicham
┃ 🎄 ${prefix}alycia
┃ 🎄 ${prefix}alifox
┗֘━━━━━•°✧°•| ⊰🎄⊱ |•°✧°•━━┛`;
};

exports.menu18 = menu18;

let file = require.resolve(__filename)
fs.watchFile(file, () => {
    fs.unwatchFile(file)
    console.log(colors.blue(`Modificação detectada: '.${__filename}' - Arquivo Atualizado os Menu.`))
    delete require.cache[file]
    require(file)
})


