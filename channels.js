// Public YouTube video IDs. Times are the scheduled start or end of a listing, expressed in AWST.
const youtubeShows = [
 // video ID, location, broadcaster, UTC offset in winter 2026, country, poster, start, approximate end, programme
 ['mz-QvjKEcxs','Sydney','ABC iview',11,'AU','sydney','17:41','21:20','Harbour concert & fireworks'],
 ['-PWMxjBgr0k','Singapore','CNA',8,'SG','singapore','','','Live news · regular service'],
 ['BfTja_Wwmbk','Taipei','TVBS News',8,'TW','taipei','18:00','00:30','Taiwan New Year coverage'],
 ['gb88OJ8A-IM','Bangkok','ICONSIAM',7,'TH','bangkok','17:49','01:40','Amazing Thailand Countdown'],
 ['RpZD4Xo0kfs','Auckland','Associated Press',13,'NZ','','18:45','19:20','Auckland fireworks'],
 ['rUknNKg8M5M','Worldwide','ABC News',-5,'US','','19:00','14:30','New Year around the world'],
 ['q4VMCe9NDug','Worldwide','Sky News',0,'GB','','19:00','14:30','Global fireworks coverage'],
 ['sKKEEsO1cRU','Tainan','TVBS News',8,'TW','','17:58','00:40','Tainan countdown concert'],
 ['xe2kzTz68c4','Taiwan','TVBS News',8,'TW','','20:00','00:40','Fireworks & concerts'],
 ['JLNGGLCBQDM','Worldwide','Global News',-5,'CA','','18:45','14:30','Global celebrations'],
 ['AqN4OWOlQkA','Sydney','ABC iview',11,'AU','sydney','20:55','21:25','Midnight fireworks'],
 ['_5nTNII09fs','Taipei','TVBS News',8,'TW','taipei','22:00','00:30','Street views near Taipei 101'],
 ['eU_FmspT3F4','Taipei 101','TTV News',8,'TW','taipei','23:50','00:25','Taipei 101 fireworks'],
 ['c27msJ61XJM','Taiwan','TVBS News',8,'TW','','00:00','00:40','Midnight fireworks'],
 ['xTdk07zjml4','London','Sky News',0,'GB','','07:00','08:40','London fireworks'],
 ['1pfJJ2zwwmg','New York','Associated Press',-5,'US','','11:00','13:40','Times Square countdown'],
 ['vOTiJkg1voo','Australia','ABC News',11,'AU','','','','National news'],
 ['XVzArIxYnKM','Australia','7NEWS',11,'AU','','','','Australian headlines'],
 ['IimtbuqYIE8','Tokyo','NHK World-Japan',9,'JP','','','','Live news in English'],
 ['LuKwFajn37U','Berlin','DW News',1,'DE','','','','World news in English'],
 ['gCNeDWCI0vo','Doha','Al Jazeera English',3,'QA','','','','International news'],
 ['KQhNZQ_Uag8','New York','ABC News Live',-5,'US','','','','US news'],
 ['jC-lIQDrCdE','London','BBC News',0,'GB','','','','News and analysis'],
 ['a8V3ogYx3ro','Dubai','Associated Press',4,'AE','','03:25','04:30','Dubai fireworks'],
 ['0J8WzpWNKJM','London','Associated Press',0,'GB','','07:30','08:30','London fireworks'],
 ['lPPRe7iNOXE','Bangkok','Thai PBS',7,'TH','','19:00','21:00','Evening news in Thai']
].map(([id,city,network,offset,country,photo,start,end,show])=>({id,city,network,offset,country,photo,start,end,show}));

// Free TV labels and public playlist URLs. The browser fetches the broadcast directly.
// ID, city, network, UTC offset for New Year, country, photo, description, broadcaster, playlist
const stations = [
 ["abc-nsw", "Sydney", "ABC TV NSW", 11, "AU", "sydney", "NSW broadcast · Midnight at 9 pm Perth time", "https://iview.abc.net.au/show/abc-nsw-live-stream", "https://c.mjh.nz/abc-nsw.m3u8"],
 ["cna", "Singapore", "CNA", 8, "SG", "singapore", "Singapore news in English", "https://www.channelnewsasia.com/watch", "https://d2e1asnsl7br7b.cloudfront.net/7782e205e72f43aeb4a48ec97f66ebbe/index.m3u8"],
 ["ttv", "Taipei", "TTV News", 8, "TW", "taipei", "Mandarin news · May be delayed by hours", "https://news.ttv.com.tw/", "https://hzbq8pjnoxu7ez0.wcetv.com/hls/master-ttvnews.m3u8"],
 ["mcot", "Bangkok", "MCOT HD", 7, "TH", "bangkok", "Thai channel 30 · Entertainment and news", "https://www.mcot.net/", "https://mcothd-streaming-edge-cdn.mcot.net/tencentmcot/smil:tencentmcot.smil/chunklist_b2000000.m3u8"],
 ["abc-wa", "Perth", "ABC TV WA", 8, "AU", "", "Western Australian broadcast", "https://iview.abc.net.au/show/abc-wa-live-stream", "https://c.mjh.nz/abc-wa.m3u8"],
 ["abc-news", "Australia", "ABC News", 11, "AU", "sydney", "National news · Sydney time", "https://iview.abc.net.au/show/abc-news", "https://abc-news-dmd-streams-1.akamaized.net/out/v1/701126012d044971b3fa89406a440133/index_5.m3u8"],
 ["c31", "Melbourne", "C31", 11, "AU", "", "Community television", "https://c31.org.au/", "https://d1k6kax80wecy5.cloudfront.net/RLnAKY/program_mid/stream.m3u8"],
 ["c44", "Adelaide", "Channel 44", 10.5, "AU", "", "Community television", "https://c44.com.au/", "https://d1k6kax80wecy5.cloudfront.net/WFqZJc/program_mid/stream.m3u8"],
 ["tv5", "Bangkok", "TV5 HD", 7, "TH", "bangkok", "Thai channel 5", "https://thaitv5hd.com/", "https://nodelive.thaitv5hd.com/hls/tv5hdlive-for-thaitv5hdcom/stream_1.m3u8"],
 ["nbt2", "Bangkok", "NBT 2 HD", 7, "TH", "bangkok", "Thai public television", "https://nbt2hd.prd.go.th/", "https://cdn-edge.iiptvcdn.com/live_event/smil:f180-054a-38d7-ce66-f7cf.smil/chunklist_b2128000.m3u8"],
 ["nbt-cm", "Chiang Mai", "NBT North", 7, "TH", "", "Northern Thailand", "https://www.prd.go.th/", "https://cdn-edge.iiptvcdn.com/live_event/smil:4f6e-aa34-2034-5492-c82d.smil/chunklist_b2128000.m3u8"],
 ["nbt-world", "Bangkok", "NBT World", 7, "TH", "bangkok", "Thailand in English", "https://thainews.prd.go.th/", "https://cdn-edge.iiptvcdn.com/live_event/smil:d36f-93c1-9c58-fdcc-427f.smil/chunklist_b2128000.m3u8"],
 ["ebs1", "Seoul", "EBS 1", 9, "KR", "", "Korean educational television", "https://www.ebs.co.kr/", "https://ebsonair.ebs.co.kr/ebs1familypc/familypc1m/chunklist.m3u8"],
 ["arirang", "Seoul", "Arirang TV", 9, "KR", "", "Korea in English", "https://www.arirang.com/", "https://amdlive-ch01-ctnd-com.akamaized.net/arirang_1ch/smil:arirang_1ch.smil/chunklist_b2256000_sleng.m3u8"],
 ["fr24", "Paris", "France 24", 1, "FR", "", "International news in English", "https://www.france24.com/en/live", "https://live.france24.com/hls/live/2037218-b/F24_EN_HI_HLS/master_2300.m3u8"],
 ["dw", "Berlin", "DW", 1, "DE", "", "International news in English", "https://www.dw.com/en/live-tv/s-100825", "https://dwamdstream102.akamaized.net/hls/live/2015525/dwstream102/stream04/streamPlaylist.m3u8"],
 ["tagesschau", "Hamburg", "tagesschau24", 1, "DE", "", "German public news", "https://www.tagesschau.de/", "https://tagesschau.akamaized.net/hls/live/2020115/tagesschau/tagesschau_1/master-720p-3328.m3u8"]
].map(([id,city,network,offset,country,photo,show,site,src])=>({id,city,network,offset,country,photo,show,site,src}));
