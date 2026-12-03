const archiveData = [
  {
    year: 2025,
    minutes: 41100,
    topArtist: "Phlake",
    topSong: "come here",
    topGenre: "Dansk pop",
    topPodcast: null,
    topArtists: ["Phlake", "Mike Posner", "Wads", "Stig Rossen", "Khalid"],
    songs: [
      { rank: 1, title: "come here", artist: "Wads" },
      { rank: 2, title: "beast", artist: "Wads" },
      { rank: 3, title: "Under The Influence", artist: "ORA" },
      { rank: 4, title: "Lad Det Ske - Fra Frost", artist: "Maria Lucia" },
      { rank: 5, title: "jukeboxx", artist: "Wads" }
    ]
  },
  {
    year: 2024,
    minutes: 38665,
    podcastMinutes: 16339,
    topArtist: "Phlake",
    topSong: "Krumme's Sang",
    topGenre: "Sport",
    topPodcast: "Mediano",
    topArtists: ["Phlake", "Stig Rossen", "Mercedes the Virus", "Laus Høybye", "ZOO Børneklub"],
    songs: [
      { rank: 1, title: "Krumme's Sang", artist: "Laus Høybye, Krummerne" },
      { rank: 2, title: "Menneskesøn", artist: "Stig Rossen" },
      { rank: 3, title: "Jeg Vil Ha' En Baby", artist: "Anne-Grethe Bjarup Riis, Anders W. Berthelsen" },
      { rank: 4, title: "10 Feet (feat. Gorgeous)", artist: "Phlake, Gorgeous" },
      { rank: 5, title: "Jeg er på vej", artist: "Stig Rossen, Jamie Morton" }
    ]
  },
  {
    year: 2023,
    minutes: 61836,
    topArtist: "Phlake",
    topSong: "T.I.D.O.Y.S.",
    topGenre: null,
    topPodcast: null,
    topArtists: ["Phlake", "Mercedes the Virus", "Dua Lipa", "Ida Laurberg", "Stig Rossen"],
    songs: [
      { rank: 1, title: "T.I.D.O.Y.S.", artist: "Phlake, Mercedes the Virus" },
      { rank: 2, title: "Better Days", artist: "Phlake" },
      { rank: 3, title: "Don’t Start Now", artist: "Dua Lipa" },
      { rank: 4, title: "Jeg Ka' Rigtig Godt Li' Dig", artist: "Ida Laurberg, andreas odbjerg" },
      { rank: 5, title: "Jeg er på vej", artist: "Stig Rossen, Jamie Morton" }
    ]
  },
  {
    year: 2022,
    minutes: 54390,
    topArtist: "Phlake",
    topSong: "2min (feat. Vera)",
    topGenre: "Pop",
    topPodcast: null,
    topArtists: ["Phlake", "Mike Posner", "Norah Jones", "andreas odbjerg", "Kygo"],
    songs: [
      { rank: 1, title: "2min (feat. Vera)", artist: "Phlake, Vera" },
      { rank: 2, title: "hjem fra fabrikken", artist: "andreas odbjerg" },
      { rank: 3, title: "Fra Start", artist: "De Danske Hyrder" },
      { rank: 4, title: "10 Feet", artist: "Phlake" },
      { rank: 5, title: "STOR MAND", artist: "Tobias Rahim, andreas odbjerg" }
    ]
  },
  {
    year: 2021,
    minutes: 60552,
    topArtist: "Mike Posner",
    topSong: "Aliens Need Love Too",
    topGenre: "Tropical house",
    topPodcast: null,
    topArtists: ["Mike Posner", "Phlake", "Justin Bieber", "Khalid", "Zara Larsson"],
    songs: [
      { rank: 1, title: "Aliens Need Love Too", artist: "Phlake, Mercedes the Virus" },
      { rank: 2, title: "Lidt til Lægterne", artist: "P3, Lidt til Lægterne" },
      { rank: 3, title: "RELATIONS", artist: "Felix Sandman, Astrid S" },
      { rank: 4, title: "Over", artist: "Aérotique, Tara Mobee" },
      { rank: 5, title: "Never Meant to Last", artist: "Citna" }
    ]
  },
  {
    year: 2020,
    minutes: null,
    topArtist: "Shalom Dubas",
    topSong: "Something Like This",
    topGenre: null,
    topPodcast: null,
    topArtists: ["Shalom Dubas", "JAYDOT", "Khalid", "andreas odbjerg", "Vera"],
    songs: [
      { rank: 1, title: "Something Like This", artist: "Shalom Dubas, JAYDOT" },
      { rank: 2, title: "Know Your Worth", artist: "Khalid, Disclosure" },
      { rank: 3, title: "føler mig selv 100", artist: "andreas odbjerg" },
      { rank: 4, title: "Antananarivo", artist: "Vera" },
      { rank: 5, title: "All Around Me", artist: "Justin Bieber" }
    ]
  },
  {
    year: 2019,
    minutes: null,
    topArtist: "Mike Posner",
    topSong: "Move On",
    topGenre: null,
    topPodcast: null,
    topArtists: ["Mike Posner", "Mickey", "Chris Brown", "Karl William", "Famous Yesterday"],
    songs: [
      { rank: 1, title: "Move On", artist: "Mike Posner" },
      { rank: 2, title: "Feel It", artist: "Mickey, Theophilus London" },
      { rank: 3, title: "Undecided", artist: "Chris Brown" },
      { rank: 4, title: "Selvom Du", artist: "Karl William" },
      { rank: 5, title: "Make You", artist: "Famous Yesterday" }
    ]
  },
  {
    year: 2018,
    minutes: null,
    topArtist: "Phlake",
    topSong: "New Slow",
    topGenre: null,
    topPodcast: null,
    topArtists: ["Phlake", "Frank Ocean", "Calvin Harris", "Drake", "KESI"],
    songs: [
      { rank: 1, title: "New Slow", artist: "Phlake" },
      { rank: 2, title: "Moon River", artist: "Frank Ocean" },
      { rank: 3, title: "Promises", artist: "Calvin Harris, Sam Smith, Jessie Reyez" },
      { rank: 4, title: "Don’t Matter To Me", artist: "Drake, Michael Jackson" },
      { rank: 5, title: "Kom Over", artist: "KESI" }
    ]
  },
  {
    year: 2017,
    minutes: null,
    topArtist: "Moses: Andreas",
    topSong: "Gazeller",
    topGenre: null,
    topPodcast: null,
    topArtists: ["Moses: Andreas", "Fie Laursen", "Frank Ocean", "Lorde", "Francis and the Lights"],
    songs: [
      { rank: 1, title: "Gazeller", artist: "Moses: Andreas" },
      { rank: 2, title: "Justin", artist: "Fie Laursen" },
      { rank: 3, title: "Biking", artist: "Frank Ocean, JAY-Z, Tyler, The Creator" },
      { rank: 4, title: "Green Light", artist: "Lorde" },
      { rank: 5, title: "May I Have This Dance", artist: "Francis and the Lights, Chance the Rapper" }
    ]
  }
];

const manualImages = {
  artists: {
    "phlake": "https://image-cdn-fa.spotifycdn.com/image/ab67616100005174ca562d7b2a59652b2669433f",
    "mike posner": "https://image-cdn-fa.spotifycdn.com/image/ab676161000051747adb9b4f4a089a65b069e6b9",
    "wads": "https://image-cdn-fa.spotifycdn.com/image/ab67616100005174e7fe2c360e75de8f3610dbf3",
    "stig rossen": "https://i.scdn.co/image/981806636aae9d50937955ea70d7229accdf78e6",
    "khalid": "https://image-cdn-fa.spotifycdn.com/image/ab676161000051748f77c3eddc1869e9542b04bc",
    "justin bieber": "https://image-cdn-fa.spotifycdn.com/image/ab676161000051747e9a06876e8dff502a416d6f",
    "frank ocean": "https://image-cdn-fa.spotifycdn.com/image/ab676161000051747ee3123dfde6ff0dfe5642fb",
    "dua lipa": "https://image-cdn-fa.spotifycdn.com/image/ab67616100005174c36dd9eb55fb0db4911f25dd",
    "calvin harris": "https://image-cdn-fa.spotifycdn.com/image/ab676161000051748ebba5e60113b48de8c11f6b",
    "drake": "https://image-cdn-fa.spotifycdn.com/image/ab676161000051744293385d324db8558179afd9",
    "kygo": "https://image-cdn-fa.spotifycdn.com/image/ab67616100005174814ca09ab2f07b019c5f5f4b",
    "norah jones": "https://image-cdn-fa.spotifycdn.com/image/ab6761610000517487ab7ae985df4ad39af3cc4e",
    "andreas odbjerg": "https://image-cdn-fa.spotifycdn.com/image/ab6761610000517495ec93fdc5c07e75ee33c497",
    "zara larsson": "https://image-cdn-fa.spotifycdn.com/image/ab676161000051746c9a7b87381cd3dcc8a5f65b"
  },
  covers: {
    "come here": "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0285c51103eb43960b1a74aced",
    "beast": "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02540c73c8616fec8fc10b4c9b",
    "under the influence": "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02229f0e3ce1eab83d5a8befb0",
    "lad det ske - fra frost": "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0271a8b284ffc0da29d030cb0f",
    "jukeboxx": "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0285b2c230c0ae2a5b8b748fa2",
    "krumme's sang": "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e0255d62964be0d91d3d3ba0201",
    "menneskesøn": "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e023417c2e639b79f4a7c0fa905",
    "10 feet (feat. gorgeous)": "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02bbf9d3419bd072d7c2483fbe",
    "new slow": "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02f6ebbdaf7e16444d10c4e84d",
    "move on": "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02be8cf76330e4c079fd2c40e6",
    "2min (feat. vera)": "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02bbf9d3419bd072d7c2483fbe",
    "aliens need love too": "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02ad04bd4fc925827b613218f4",
    "t.i.d.o.y.s.": "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02ad04bd4fc925827b613218f4"
  }
};


archiveData.unshift({
 year:2026,minutes:44557,podcastMinutes:23348,topArtist:"Phlake",topSong:"i think i'm addicted",topGenre:"Dansk pop",topPodcast:"Støt Mediano",
 topArtists:["Phlake","Zara Larsson","oskar med k","Fred again..","Mike Posner"],
 songs:[{rank:1,title:"i think i'm addicted",artist:"oskar med k, Haley Joelle",detail:"85 afspilninger · første gang i januar"},{rank:2,title:"Release Me",artist:"oskar med k",detail:"8 dage i træk"},{rank:3,title:"Blue Moon",artist:"Zara Larsson",detail:"31 afspilninger i opdagelsesmåneden"},{rank:4,title:"Midnight Sun",artist:"Zara Larsson"},{rank:5,title:"Kom Tilbage, Augusta",artist:"Viola, MGP"}],
 albums:[["feel","oskar med k"],["Midnight Sun","Zara Larsson"],["Phine","Phlake"],["Space Sicks Basics","Wads"],["The Illegal Download Of Your Soul","Phlake, Mercedes the Virus"]],
 genres:["Dansk pop","Stutter House","Cool jazz","Tropical house","Elektropop"],
 podcasts:["Støt Mediano","Mediano","Sig det' løgn","Klubhuset Podcast","Langt fra løgnen"],
 playlists:["Chill","blandet ukendt","Tropical/Deep House","Phlake","Zara Larsson Setlist 2026…"],
 listeningAge:27,listenerPercent:5,moreListeners:952000000,genreCount:222,songCount:1676,newArtists:186,playlistCount:28,soundStatus:"Single",
 fans:[["oskar med k","0,5 %","66.180 (delt)"],["Fred again..","0,7 %","538.314 (delt)"],["Mike Posner","0,05 %","18.701"]],
 podcastFan:{minutes:7540,percent:22}
});
const getYear=y=>archiveData.find(d=>d.year===y);
Object.assign(getYear(2025),{listeningAge:26});
Object.assign(getYear(2024),{topGenre:null,podcastTopic:"Sport",podcastTopicPercent:4,podcasts:["Mediano","Støt Mediano","Q&CO på B.T.","Godnathistorier For Børn - Bamsen Geo","Third Ear"],fans:[["Phlake","0,05 %",null,"4.350 minutter · 8 dage i træk"]],topSongDetail:"95 afspilninger · første gang 9. februar · top 0,001 % globalt"});
getYear(2019).songs[1].artist="Octavian, Theophilus London";
getYear(2019).songs[1].title="Feel It (feat. Theophilus London)";
getYear(2019).topArtists[1]="Octavian";
getYear(2021).songs[1].title="Lidt til Lægterne (Kå Så Danmark)";
const verifiedRankYears=new Set([2026,2025,2024,2022,2021]);
const history=[
 [2025,"Wads","201 afspilninger","Året hvor du begyndte at lytte til Wads.","artist","Wads",""],
 [2024,"The Illegal Download Of Your Soul","369 afspilninger","Et af dine favoritalbum; du lytter stadig til Aliens Need Love Too.","album","The Illegal Download Of Your Soul","Phlake, Mercedes the Virus"],
 [2023,"Phlake","5.488 minutter","Dit største år med Phlake til dato.","artist","Phlake",""],
 [2022,"hjem fra fabrikken","135 minutter","Dit største år med sangen.","track","hjem fra fabrikken","andreas odbjerg"],
 [2021,"T.I.D.O.Y.S. (Remixes)","62 afspilninger","Soundtracket til dit 2021.","album","T.I.D.O.Y.S. (Remixes)","Phlake, Mercedes the Virus"],
 [2020,"Khalid","812 minutter","Dit største år med Khalid; 55 afspilninger af Know Your Worth.","artist","Khalid",""],
 [2019,"Nothing Is Wrong","217 minutter","Mike Posner · 173 afspilninger siden da (opgjort i 2026).","track","Nothing Is Wrong","Mike Posner"],
 [2018,"Scorpion","574 minutter","Drake · 933 afspilninger siden da (opgjort i 2026).","album","Scorpion","Drake"],
 [2017,"Kygo","1.197 minutter","Dit største år med Kygo til dato.","artist","Kygo",""]
];
const cdn="https://image-cdn-fa.spotifycdn.com/image/";
Object.assign(manualImages.artists,{"oskar med k":cdn+"ab6761610000f1785b20497e2d4858ba2d565f3a","fred again..":"https://image-cdn-ak.spotifycdn.com/image/ab6761610000f17868935b1f2ab5f3c2cb8c181a","zara larsson":cdn+"ab6761610000f178d519a7e349541cba8f85e965"});
Object.assign(manualImages.covers,{"i think i'm addicted":cdn+"ab67616d00001e021763a79480ed5e9004d6c60c","release me":cdn+"ab67616d00001e02ae538393567cd07302b40590","blue moon":cdn+"ab67616d00001e0293872dded9b6fe861ac52752","midnight sun":cdn+"ab67616d00001e0293872dded9b6fe861ac52752"});
const albumImages={"feel":manualImages.covers["release me"],"midnight sun":manualImages.covers["midnight sun"],"phine":manualImages.covers["2min (feat. vera)"]};

let selectedYear=archiveData[0].year, tab="overview", category="Kunstnere", compareFrom=2025,compareTo=2026;
const $=id=>document.getElementById(id);
const fmt=n=>n==null?"Ikke oplyst":Number(n).toLocaleString("da-DK");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s??"").normalize("NFKC").toLowerCase().replace(/[’‘]/g,"'").trim();
const initials=s=>String(s).split(/\s+/).slice(0,2).map(x=>x[0]||"").join("").toUpperCase();
const cache=new Map();
const categories=["Kunstnere","Sange","Album","Genrer","Podcasts","Playlister"];
const views=[["overview","Overblik"],["lists","Toplister"],["development","Udvikling"],["history","Musikhistorie"],["fans","Fanstatistik"]];
function art(type,title,artist=""){
 if(!["artist","track","album","podcast"].includes(type))return '<div class="cover placeholder" aria-hidden="true">♫</div>';
 return '<div class="'+(type==="artist"?"avatar":"cover")+' artwork" data-kind="'+esc(type)+'" data-title="'+esc(title)+'" data-artist="'+esc(artist)+'" aria-label="'+esc(title)+'">'+esc(initials(title))+'</div>';
}
async function lookup(type,title,artist){
 const term=type==="artist"?title:title+" "+artist;
 const entity={artist:"musicArtist",track:"song",album:"album",podcast:"podcast"}[type];
 const key=type+":"+norm(term);
 if(cache.has(key))return cache.get(key);
 const promise=(async()=>{
  if(type==="artist"){
   try{
    const url="https://da.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch="+encodeURIComponent(title)+"&gsrlimit=5&prop=pageimages&piprop=thumbnail&pithumbsize=240&format=json&origin=*";
    const j=await (await fetch(url)).json();
    const p=Object.values(j.query?.pages||{}).find(p=>norm(p.title).replace(/\s+\([^)]*\)$/,"")===norm(title));
    if(p?.thumbnail?.source)return p.thumbnail.source;
   }catch{}
   return "";
  }
  for(const country of ["DK","US"]){
   try{
    const j=await (await fetch("https://itunes.apple.com/search?term="+encodeURIComponent(term)+"&country="+country+"&entity="+entity+"&limit=12")).json();
    const match=j.results?.find(r=>{
     const name=type==="track"?r.trackName:r.collectionName||r.trackName;
     const a=norm(r.artistName),primary=norm(artist.split(",")[0]);
     const titleMatch=norm(name)===norm(title)||norm(name).replace(/\s*-\s*single$/,"")===norm(title);
     return titleMatch&&(!primary||a.includes(primary)||primary.includes(a))&&r.artworkUrl100;
    });
    if(match)return match.artworkUrl100;
   }catch{}
  }
  return "";
 })();
 cache.set(key,promise);return promise;
}
function hydrate(){
 document.querySelectorAll(".artwork:not([data-loaded])").forEach(async el=>{
  el.dataset.loaded="1";const {kind,title,artist}=el.dataset;
  const manual=kind==="artist"?manualImages.artists[norm(title)]:kind==="album"?albumImages[norm(title)]:kind==="track"?manualImages.covers[norm(title)]:null;
  const show=src=>new Promise(resolve=>{if(!src){resolve(false);return;}const im=new Image();im.alt="";im.referrerPolicy="no-referrer";im.onload=()=>{if(el.isConnected)el.replaceChildren(im);resolve(true)};im.onerror=()=>resolve(false);im.src=src;});
  if(!(await show(manual))&&el.isConnected)await show(await lookup(kind,title,artist));
 });
}
function heading(t,sub=""){return '<div class="page-heading"><h2>'+esc(t)+'</h2>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div>'}
function metric(label,value,sub=""){return '<div class="metric-card"><span>'+esc(label)+'</span><strong>'+esc(value)+'</strong>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</div>'}
function listRow(i,title,artist="",kind="plain",detail="",ranked=true){
 return '<div class="rank-row"'+(detail?' title="'+esc(detail)+'"':'')+'><div class="rank">'+(ranked?"#"+i:"•")+'</div>'+art(kind,title,artist)+'<div class="rank-text"><div class="item-title">'+esc(title)+'</div>'+(artist?'<div class="item-subtitle">'+esc(artist)+'</div>':'')+(detail?'<div class="detail">'+esc(detail)+'</div>':'')+'</div></div>';
}
function rankData(d,c){
 if(c==="Kunstnere")return d.topArtists.map(a=>[a,"","artist",d.fans?.find(f=>f[0]===a)?.slice(1,3).filter(Boolean).join(" · ")||""]);
 if(c==="Sange")return d.songs.map(s=>[s.title,s.artist,"track",s.detail||(s.rank===1?d.topSongDetail:"")||""]);
 if(c==="Album")return (d.albums||[]).map(a=>[a[0],a[1],"album",""]);
 if(c==="Genrer")return (d.genres||(d.topGenre?[d.topGenre]:[])).map(a=>[a,"","plain",""]);
 if(c==="Podcasts")return (d.podcasts||(d.topPodcast?[d.topPodcast]:[])).map(a=>[a,"","podcast",a===d.topPodcast&&d.podcastFan?fmt(d.podcastFan.minutes)+" minutter · top "+d.podcastFan.percent+" %":""]);
 return (d.playlists||[]).map(a=>[a,"","plain",""]);
}
function listPanel(d,c){
 const unverified=c==="Kunstnere"&&!verifiedRankYears.has(d.year);
 const rows=rankData(d,c);
 return '<article class="panel"><div class="panel-title-row"><div><p class="section-label">'+esc(unverified?"Kunstnere fra favoritsangene · ikke officiel rangliste":c)+'</p><h3>'+esc(d.year)+'</h3></div></div><div class="rank-list">'+(rows.length?rows.slice(0,5).map((r,i)=>listRow(i+1,...r,!unverified)).join(""):'<p class="muted">Ingen oplysninger for dette år.</p>')+'</div></article>';
}
function overview(d){
 let out=heading("Wrapped "+d.year, d.minutes==null?"Favoritsange fra årets playliste":"Årets dokumenterede lyttevaner");
 out+='<div class="metric-grid overview-metrics">'+metric("Topkunstner",verifiedRankYears.has(d.year)?d.topArtist:"Ikke dokumenteret")+metric("Topsang",d.topSong)+metric("Musikgenre",d.topGenre||"Ikke oplyst")+metric("Samlet lyttetid",fmt(d.minutes),d.listenerPercent?"Top "+d.listenerPercent+" % globalt":"Spotify")+'</div>';
 if(d.year===2026)out+='<div class="metric-grid extra-metrics">'+metric("Sange",fmt(d.songCount))+metric("Genrer",fmt(d.genreCount))+metric("Nye kunstnere",fmt(d.newArtists))+metric("Playlister",fmt(d.playlistCount))+metric("Lytteralder",d.listeningAge+" år","26 år i 2025")+metric("Lydstatus",d.soundStatus)+metric("Podcastminutter",fmt(d.podcastMinutes))+metric("Lyttede mere end", "952 mio.","andre brugere")+'</div>';
 else if(d.listeningAge||d.podcastMinutes)out+='<div class="metric-grid extra-metrics">'+(d.listeningAge?metric("Lytteralder",d.listeningAge+" år"):"")+(d.podcastMinutes?metric("Podcastminutter",fmt(d.podcastMinutes)):"")+(d.podcastTopic?metric("Podcastemne",d.podcastTopic,"Top "+d.podcastTopicPercent+" % globalt"):"")+'</div>';
 out+='<div class="top-grid">'+listPanel(d,"Kunstnere")+listPanel(d,"Sange")+'</div>';
 out+=heading("Årene i overblik","Vælg et år · nyeste først")+'<div class="year-strip">'+archiveData.map((a,i)=>'<button class="year-tile '+(a.year===d.year?"active":"")+'" data-year="'+a.year+'" style="--tile:'+["#22654b","#168b47","#176b85","#604a95","#963d72","#a65a25"][i%6]+'"><strong>'+a.year+'</strong><span>'+esc(a.topSong)+'</span><small>'+esc(verifiedRankYears.has(a.year)?a.topArtist:"Favoritsange")+'</small><small>'+ (a.minutes==null?"":fmt(a.minutes)+" min.")+'</small></button>').join("")+'</div>';
 return out;
}
function lists(d){
 return heading("Toplister · "+d.year,"Kun de tilgængelige oplysninger for det valgte år.")+'<div class="category-nav">'+categories.map(c=>'<button data-category="'+c+'" class="pill '+(c===category?"active":"")+'">'+c+'</button>').join("")+'</div>'+listPanel(d,category);
}
function occurrences(artist){
 const map=new Map();
 archiveData.forEach(d=>{
  if(artist&&!verifiedRankYears.has(d.year))return;
  (artist?d.topArtists:d.songs).forEach((a,i)=>{
   const name=artist?a:a.title, k=norm(name)+(artist?"":"|"+norm(a.artist));
   if(!map.has(k))map.set(k,{name,artist:artist?"":a.artist,years:[],ranks:[]});
   const e=map.get(k);e.years.push(d.year);e.ranks.push(i+1);
  });
 });return [...map.values()].filter(e=>e.years.length>1).sort((a,b)=>b.years.length-a.years.length||Math.min(...a.ranks)-Math.min(...b.ranks));
}
function compare(){
 const a=getYear(compareFrom),b=getYear(compareTo);
 const val=(x,y)=>x==null||y==null?"Ikke sammenligneligt":x===y?"Uændret":"Skift";
 const card=(label,x,y,status)=>metric(label,status,String(x??"—")+" → "+String(y??"—"));
 return '<article class="panel"><h3>Sammenlign to år</h3><div class="compare-controls">'+[["Fra",a,"from"],["Til",b,"to"]].map(([label,d,id])=>'<label>'+label+'<select id="'+id+'">'+archiveData.map(e=>'<option '+(e.year===d.year?"selected":"")+' value="'+e.year+'">'+e.year+'</option>').join("")+'</select></label>').join("")+'</div><div class="metric-grid extra-metrics">'+card("Topkunstner",verifiedRankYears.has(a.year)?a.topArtist:null,verifiedRankYears.has(b.year)?b.topArtist:null,val(verifiedRankYears.has(a.year)?a.topArtist:null,verifiedRankYears.has(b.year)?b.topArtist:null))+card("Topsang",a.topSong,b.topSong,val(a.topSong,b.topSong))+card("Musikgenre",a.topGenre,b.topGenre,val(a.topGenre,b.topGenre))+card("Spotify-minutter",fmt(a.minutes),fmt(b.minutes),"Kun kontekst")+'</div></article>';
}
function development(){
 const ar=occurrences(true);const names=[...new Set([...ar.map(a=>a.name),"Zara Larsson","Stig Rossen","oskar med k","Fred again.."])].slice(0,6);
 const years=archiveData.filter(d=>d.minutes!=null);
 let out=heading("Udvikling","På tværs af år · kun dokumenterede kunstnerrangeringer.");
 out+='<article class="panel"><h3>Årets nr. 1</h3><div class="table-wrap"><table><thead><tr><th>År</th><th>Kunstner</th><th>Sang</th><th>Musikgenre</th></tr></thead><tbody>'+archiveData.map(d=>'<tr><th>'+d.year+'</th><td>'+esc(verifiedRankYears.has(d.year)?d.topArtist:"—")+'</td><td>'+esc(d.topSong)+'</td><td>'+esc(d.topGenre||"—")+'</td></tr>').join("")+'</tbody></table></div></article>';
 out+='<article class="panel"><h3>Kunstner-heatmap</h3><div class="table-wrap"><table class="heat"><thead><tr><th>År</th>'+names.map(n=>'<th>'+esc(n)+'</th>').join("")+'</tr></thead><tbody>'+archiveData.map(d=>'<tr><th>'+d.year+'</th>'+names.map(n=>{const r=verifiedRankYears.has(d.year)?d.topArtists.indexOf(n)+1:0;return '<td><span class="heat-cell '+(r?"has-rank":"")+'" style="--level:'+(r?(6-r)/5:0)+'">'+(r?"#"+r:"—")+'</span></td>'}).join("")+'</tr>').join("")+'</tbody></table></div><p class="muted">— betyder ikke i dokumenteret top 5 eller manglende data.</p></article>';
 out+='<div class="top-grid">'+[true,false].map(isArtist=>'<article class="panel"><h3>Gengangere · '+(isArtist?"kunstnere":"sange")+'</h3>'+occurrences(isArtist).slice(0,5).map((e,i)=>listRow(i+1,e.name,e.artist,isArtist?"artist":"track",e.years.join(" · "),false)).join("")+'</article>').join("")+'</div>';
 out+=compare()+'<article class="panel"><h3>Samlet Spotify-lyttetid</h3><div class="bar-list">'+years.map(d=>'<div class="bar-row"><span>'+d.year+'</span><div class="bar-track"><div style="width:'+100*d.minutes/Math.max(...years.map(a=>a.minutes))+'%"></div></div><strong>'+fmt(d.minutes)+'</strong></div>').join("")+'</div><p class="muted">Podcastudbuddet har ændret sig. Minutterne er derfor kontekst, ikke et mål for udviklingen i musiklytning.</p></article>';
 out+='<article class="panel"><h3>Podcasts og øvrig lyttetid</h3>'+years.filter(d=>d.podcastMinutes!=null).map(d=>'<div class="split-row"><strong>'+d.year+'</strong><div class="split-bar"><span style="width:'+100*(d.minutes-d.podcastMinutes)/d.minutes+'%">'+fmt(d.minutes-d.podcastMinutes)+'</span><span style="width:'+100*d.podcastMinutes/d.minutes+'%">'+fmt(d.podcastMinutes)+'</span></div></div>').join("")+'<p class="muted">Grøn: øvrig lyttetid (samlet minus podcasts). Lilla: podcasts. Forudsætter at podcastminutter indgår i totalen.</p></article>';
 return out;
}
function musicHistory(){
 return heading("Min musikhistorie","Historiske tilbageblik fra Wrapped 2026 · nyeste først.")+'<div class="history-strip">'+history.map(h=>'<article class="panel history-card"><p class="section-label">'+h[0]+'</p>'+art(h[4],h[5],h[6])+'<h3>'+esc(h[1])+'</h3><strong class="accent">'+esc(h[2])+'</strong><p>'+esc(h[3])+'</p></article>').join("")+'</div><p class="muted">Nedslagene er særlige minder, ikke nødvendigvis årets topplaceringer.</p>';
}
function fans(){
 return heading("Fanstatistik","Dokumenterede fanplaceringer · nyeste først.")+archiveData.filter(d=>d.fans?.length).map(d=>'<article class="panel"><h3>'+d.year+'</h3>'+d.fans.map(f=>'<div class="fan-row">'+art("artist",f[0])+'<div><strong>'+esc(f[0])+'</strong><div class="item-subtitle">'+esc(f[2]?"Global fan nr. "+f[2]:f[3]||"")+'</div></div><strong class="accent">Top '+esc(f[1])+'</strong></div>').join("")+(d.podcastFan?'<div class="fan-row">'+art("podcast",d.topPodcast)+'<div><strong>'+esc(d.topPodcast)+'</strong><div class="item-subtitle">'+fmt(d.podcastFan.minutes)+' minutter</div></div><strong class="accent">Top '+d.podcastFan.percent+' %</strong></div>':"")+'</article>').join("")+'<p class="muted">2026: Fanplaceringer for Phlake og Zara Larsson er ikke oplyst i de modtagne billeder.</p>';
}
function render(){
 const d=getYear(selectedYear);
 $("nav").innerHTML=views.map(([id,label])=>'<button data-view="'+id+'" class="pill '+(tab===id?"active":"")+'" aria-pressed="'+(tab===id)+'">'+label+'</button>').join("");
 $("yearFilter").hidden=!["overview","lists"].includes(tab);
 $("yearFilter").innerHTML=archiveData.map(a=>'<button class="pill '+(a.year===selectedYear?"active":"")+'" data-year="'+a.year+'" aria-pressed="'+(a.year===selectedYear)+'">'+a.year+'</button>').join("");
 $("content").innerHTML=({overview:()=>overview(d),lists:()=>lists(d),development,musicHistory,history:musicHistory,fans}[tab])();
 hydrate();
}
document.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.view){tab=b.dataset.view;render();window.scrollTo({top:0,behavior:"smooth"});}
 else if(b.dataset.year){selectedYear=Number(b.dataset.year);render();window.scrollTo({top:0,behavior:"smooth"});}
 else if(b.dataset.category){category=b.dataset.category;render();}
});
document.addEventListener("change",e=>{if(e.target.id==="from")compareFrom=Number(e.target.value);else if(e.target.id==="to")compareTo=Number(e.target.value);else return;render();});
render();
