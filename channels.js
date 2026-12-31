// Public YouTube video IDs. Times are the scheduled start or end of a listing, expressed in AWST.
const shows = [
 // video ID, location, broadcaster, UTC offset in winter 2026, country, poster, start, approximate end, programme
 ['mz-QvjKEcxs','Sydney','ABC iview',11,'AU','sydney','17:41','21:20','Harbour concert & fireworks'],
 ['-PWMxjBgr0k','Singapore','CNA',8,'SG','singapore','','','Live news · regular service'],
 ['BfTja_Wwmbk','Taipei','TVBS News',8,'TW','taipei','18:00','00:30','Taiwan New Year coverage'],
 ['gb88OJ8A-IM','Bangkok','ICONSIAM',7,'TH','bangkok','17:49','01:40','Amazing Thailand Countdown'],
 ['f-uCPNQFK9A','Auckland','TTV News',13,'NZ','','19:00','19:20','Auckland fireworks'],
 ['rUknNKg8M5M','Worldwide','ABC News',-5,'US','','19:00','14:30','New Year around the world'],
 ['q4VMCe9NDug','Worldwide','Sky News',0,'GB','','19:00','14:30','Global fireworks coverage'],
 ['sKKEEsO1cRU','Tainan','TVBS News',8,'TW','','17:58','00:40','Tainan countdown concert'],
 ['xe2kzTz68c4','Taiwan','TVBS News',8,'TW','','20:00','00:40','Fireworks & concerts'],
 ['-6fN3CMpabQ','New Taipei','TTV News',8,'TW','','20:27','21:15','Danjiang Bridge fireworks'],
 ['AqN4OWOlQkA','Sydney','ABC iview',11,'AU','sydney','20:55','21:25','Midnight fireworks'],
 ['_5nTNII09fs','Taipei','TVBS News',8,'TW','taipei','22:00','00:30','Street views near Taipei 101'],
 ['eU_FmspT3F4','Taipei 101','TTV News',8,'TW','taipei','23:50','00:25','Taipei 101 fireworks'],
 ['c27msJ61XJM','Taiwan','TVBS News',8,'TW','','00:00','00:40','Midnight fireworks'],
 ['xTdk07zjml4','London','Sky News',0,'GB','','07:00','08:40','London fireworks'],
 ['bL9MedNTE-o','New York','TTV News',-5,'US','','13:00','13:40','Times Square countdown'],
 ['vOTiJkg1voo','Australia','ABC News',11,'AU','','','','National news'],
 ['XVzArIxYnKM','Australia','7NEWS',11,'AU','','','','Australian headlines'],
 ['IimtbuqYIE8','Tokyo','NHK World-Japan',9,'JP','','','','Live news in English'],
 ['LuKwFajn37U','Berlin','DW News',1,'DE','','','','World news in English'],
 ['gCNeDWCI0vo','Doha','Al Jazeera English',3,'QA','','','','International news'],
 ['KQhNZQ_Uag8','New York','ABC News Live',-5,'US','','','','US news'],
 ['jC-lIQDrCdE','London','BBC News',0,'GB','','','','News and analysis'],
 ['lPPRe7iNOXE','Bangkok','Thai PBS',7,'TH','','19:00','21:00','Evening news in Thai']
].map(([id,city,network,offset,country,photo,start,end,show])=>({id,city,network,offset,country,photo,start,end,show}));
