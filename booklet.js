'use strict';

const TRACKS = [{"n":1,"title":"Me and Your Mama","artist":"Childish Gambino","album":"\"Awaken, My Love!\"","duration":"6:19","explicit":false},{"n":2,"title":"TBH","artist":"PARTYNEXTDOOR","album":"PARTYNEXTDOOR","duration":"2:03","explicit":false},{"n":3,"title":"Cinderella (feat. Ty Dolla $ign)","artist":"Mac Miller, Ty Dolla $ign","album":"The Divine Feminine","duration":"8:00","explicit":true},{"n":4,"title":"Les","artist":"Childish Gambino","album":"Camp","duration":"5:17","explicit":true},{"n":5,"title":"La flaca","artist":"Jarabe De Palo","album":"La Flaca","duration":"4:21","explicit":false},{"n":6,"title":"Everybody Here Wants You","artist":"Jeff Buckley","album":"Sketches for My Sweetheart the Drunk","duration":"4:47","explicit":false},{"n":7,"title":"2 Hold U","artist":"Clairo","album":"2 Hold U","duration":"1:59","explicit":false},{"n":8,"title":"Be Quiet and Drive (Far Away)","artist":"Deftones","album":"Around the Fur","duration":"5:00","explicit":false},{"n":9,"title":"None Of Ur Friends Business","artist":"Ginuwine","album":"100% Ginuwine","duration":"6:06","explicit":true},{"n":10,"title":"Internet Girl","artist":"Blession","album":"Internet Girl","duration":"2:44","explicit":true},{"n":11,"title":"Break from Toronto","artist":"PARTYNEXTDOOR","album":"PARTYNEXTDOOR","duration":"1:39","explicit":true},{"n":12,"title":"Jonny","artist":"Faye Webster","album":"Atlanta Millionaires Club","duration":"3:47","explicit":false},{"n":13,"title":"All I Want Is You (feat. J. Cole)","artist":"Miguel, J. Cole","album":"All I Want Is You","duration":"4:58","explicit":true},{"n":14,"title":"ILoveUIHateU","artist":"Playboi Carti","album":"Whole Lotta Red","duration":"2:15","explicit":true},{"n":15,"title":"La vereda de la puerta de atrás","artist":"Extremoduro","album":"Yo, Minoría Absoluta","duration":"4:03","explicit":false},{"n":16,"title":"Apocalypse","artist":"Cigarettes After Sex","album":"Cigarettes After Sex","duration":"4:51","explicit":false},{"n":17,"title":"Enamorado tuyo","artist":"El Cuarteto De Nos","album":"Porfiado","duration":"4:20","explicit":false},{"n":18,"title":"Last Night on Earth","artist":"Green Day","album":"21st Century Breakdown","duration":"3:57","explicit":false},{"n":19,"title":"About You","artist":"The 1975","album":"Being Funny in a Foreign Language","duration":"5:26","explicit":false},{"n":20,"title":"Adore You","artist":"Juice WRLD","album":"The Party Never Ends 2.0","duration":"2:47","explicit":true},{"n":21,"title":"Flaming Hot Cheetos","artist":"Clairo","album":"Flaming Hot Cheetos","duration":"2:04","explicit":false},{"n":22,"title":"homesick","artist":"wave to earth","album":"0.1 flaws and all.","duration":"5:06","explicit":false},{"n":23,"title":"I Wanna Be Yours","artist":"Arctic Monkeys","album":"AM","duration":"3:04","explicit":false},{"n":24,"title":"Pretty Girl","artist":"Clairo","album":"Pretty Girl","duration":"2:58","explicit":false},{"n":25,"title":"she fed me brownies on the sofa","artist":"Blession","album":"boys don't keep diaries","duration":"2:39","explicit":false},{"n":26,"title":"20 Min","artist":"Lil Uzi Vert","album":"Luv Is Rage 2 (Deluxe)","duration":"3:41","explicit":true},{"n":27,"title":"Homecoming","artist":"Lil Uzi Vert","album":"Eternal Atake","duration":"3:34","explicit":true},{"n":28,"title":"C U Girl","artist":"Steve Lacy","album":"C U Girl","duration":"2:10","explicit":false},{"n":29,"title":"H.S.K.T. (feat. Wonstein)","artist":"LEEHI, Wonstein","album":"4 ONLY","duration":"3:24","explicit":false},{"n":30,"title":"miau","artist":"Young Cister","album":"miau","duration":"3:06","explicit":false},{"n":31,"title":"Sure Thing","artist":"Miguel","album":"All I Want Is You","duration":"3:15","explicit":false},{"n":32,"title":"Shut up My Moms Calling","artist":"Hotel Ugly","album":"Shut up My Moms Calling","duration":"2:45","explicit":false},{"n":33,"title":"I Don't Wanna Be Me","artist":"Type O Negative","album":"Life Is Killing Me","duration":"5:09","explicit":false},{"n":34,"title":"Let Down","artist":"Radiohead","album":"OK Computer","duration":"5:00","explicit":false},{"n":35,"title":"Fuera del Planeta - Remix","artist":"Eloy, Jowell, Randy Nota Loca, Zion","album":"Clasicos 2008-2010","duration":"3:45","explicit":true},{"n":36,"title":"Birthday Sex","artist":"Jeremih","album":"Jeremih","duration":"3:47","explicit":false},{"n":37,"title":"needy","artist":"Ariana Grande","album":"thank u, next","duration":"2:52","explicit":true},{"n":38,"title":"So payaso","artist":"Extremoduro","album":"Agila","duration":"4:42","explicit":false},{"n":39,"title":"Dirty Little Secret","artist":"The All-American Rejects","album":"Move Along","duration":"3:14","explicit":false},{"n":40,"title":"E85","artist":"Don Toliver","album":"OCTANE","duration":"2:33","explicit":true},{"n":41,"title":"Magnolia","artist":"Laufey","album":"Typical of Me EP","duration":"3:00","explicit":false},{"n":42,"title":"Nothin' on You (feat. Bruno Mars)","artist":"B.o.B, Bruno Mars","album":"B.o.B Presents: The Adventures of Bobby Ray","duration":"4:28","explicit":false},{"n":43,"title":"How Can You Be Sure?","artist":"Radiohead","album":"Fake Plastic Trees","duration":"4:22","explicit":false},{"n":44,"title":"You","artist":"Lloyd, Lil Wayne","album":"Street Love","duration":"4:33","explicit":false},{"n":45,"title":"Back N Forth","artist":"Jack Murnin","album":"Back N Forth","duration":"2:46","explicit":false},{"n":46,"title":"Freakin' Out","artist":"Dexter and The Moonrocks","album":"Freakin' Out","duration":"3:38","explicit":false},{"n":47,"title":"LOVE. FEAT. ZACARI.","artist":"Kendrick Lamar, Zacari","album":"DAMN.","duration":"3:33","explicit":false},{"n":48,"title":"The Way She Dances","artist":"N.E.R.D","album":"Fly Or Die","duration":"4:06","explicit":false},{"n":49,"title":"Pretty Girl","artist":"Jon B.","album":"Bonafide","duration":"4:18","explicit":false},{"n":50,"title":"Evergreen (You Didn’t Deserve Me At All)","artist":"Omar Apollo","album":"Ivory","duration":"3:37","explicit":false},{"n":51,"title":"Black Beatles","artist":"Rae Sremmurd, Gucci Mane","album":"SremmLife 2 (Deluxe)","duration":"4:52","explicit":true},{"n":52,"title":"Language","artist":"Paperboy Fabe, Brent Faiyaz","album":"Language","duration":"2:30","explicit":true},{"n":53,"title":"Sabanas Blancas","artist":"La Santa Grifa","album":"Frenia","duration":"4:14","explicit":true},{"n":54,"title":"Dreamin","artist":"PARTYNEXTDOOR","album":"Dreamin","duration":"2:27","explicit":true},{"n":55,"title":"I'll Sing For You (Will You Ever Know)","artist":"Love Letter","album":"You Look Good In Red","duration":"3:38","explicit":false},{"n":56,"title":"You Are the Right One","artist":"Sports","album":"Naked All the Time","duration":"2:53","explicit":false},{"n":57,"title":"Young Dumb & Broke","artist":"Khalid","album":"American Teen","duration":"3:23","explicit":false},{"n":58,"title":"Don't Let Me Down - Remastered 2009","artist":"The Beatles","album":"The Beatles 1967 - 1970 (Remastered)","duration":"3:36","explicit":false},{"n":59,"title":"My Kind of Woman","artist":"Mac DeMarco","album":"2","duration":"3:11","explicit":false},{"n":60,"title":"goosebumps","artist":"Travis Scott","album":"Birds In The Trap Sing McKnight","duration":"4:04","explicit":true},{"n":61,"title":"Doma","artist":"Jósean Log","album":"Háblate de Mí","duration":"3:09","explicit":false},{"n":62,"title":"Point in My Life","artist":"Gucci Mane","album":"Trap House 3","duration":"3:31","explicit":true},{"n":63,"title":"Talking Body","artist":"Tove Lo","album":"Queen Of The Clouds","duration":"3:58","explicit":true},{"n":64,"title":"Dile Que Tu Me Quieres","artist":"Ozuna","album":"Odisea","duration":"3:47","explicit":false},{"n":65,"title":"Niña Elegante","artist":"La Santa Grifa","album":"Niña Elegante","duration":"3:02","explicit":true},{"n":66,"title":"Out of Touch","artist":"Daryl Hall & John Oates","album":"The Very Best of Daryl Hall & John Oates","duration":"4:10","explicit":false},{"n":67,"title":"Routine Rouge","artist":"PARTYNEXTDOOR","album":"PARTYNEXTDOOR 3 (P3)","duration":"3:09","explicit":true},{"n":68,"title":"1000 Blunts","artist":"$uicideboy$","album":"Sing Me a Lullaby, My Sweet Temptation","duration":"2:55","explicit":true},{"n":69,"title":"Excavator","artist":"Don Toliver","album":"OCTANE","duration":"3:31","explicit":true},{"n":70,"title":"Without You","artist":"Strawberry Guy","album":"Without You","duration":"3:48","explicit":false},{"n":71,"title":"Close To Me","artist":"Ellie Goulding, Diplo, Swae Lee","album":"Brightest Blue","duration":"3:03","explicit":true},{"n":72,"title":"BbY WOW","artist":"KAROL G, Judeline, rusowsky","album":"NO ME ARREPIENTO DE SENTIR TANTO","duration":"3:46","explicit":false},{"n":73,"title":"Accidentally In Love - From \"Shrek 2\" Soundtrack","artist":"Counting Crows","album":"Films About Ghosts: The Best Of...","duration":"3:08","explicit":false},{"n":74,"title":"IMPULSIVE","artist":"Thekidszn","album":"IMPULSIVE","duration":"2:36","explicit":false},{"n":75,"title":"I KNOW ?","artist":"Travis Scott","album":"UTOPIA","duration":"3:32","explicit":true},{"n":76,"title":"Superposition","artist":"Avenoir","album":"Superposition","duration":"3:35","explicit":false},{"n":77,"title":"Housewife","artist":"Tate McRae","album":"Housewife","duration":"3:29","explicit":false},{"n":78,"title":"Tiramisu","artist":"Don Toliver","album":"OCTANE","duration":"2:19","explicit":true},{"n":79,"title":"Who Shot Cupid?","artist":"Juice WRLD","album":"Death Race For Love (Bonus Track Version)","duration":"3:34","explicit":true},{"n":80,"title":"Heartbeat","artist":"Childish Gambino","album":"Camp","duration":"4:30","explicit":true},{"n":81,"title":"Sienna","artist":"The Marías","album":"Submarine","duration":"3:45","explicit":false},{"n":82,"title":"No. 1 Party Anthem","artist":"Arctic Monkeys","album":"AM","duration":"4:03","explicit":false},{"n":83,"title":"Something About You","artist":"Eyedress, Dent May","album":"Mulholland Drive","duration":"2:33","explicit":false},{"n":84,"title":"Tek It","artist":"Cafuné","album":"Running","duration":"3:12","explicit":false},{"n":85,"title":"K.","artist":"Cigarettes After Sex","album":"Cigarettes After Sex","duration":"5:20","explicit":false},{"n":86,"title":"Sweet","artist":"Cigarettes After Sex","album":"Cigarettes After Sex","duration":"4:52","explicit":false},{"n":87,"title":"One Night Only","artist":"Sonder","album":"One Night Only","duration":"3:16","explicit":false},{"n":88,"title":"Love Me","artist":"Lil Wayne, Drake, Future","album":"I Am Not A Human Being II","duration":"4:15","explicit":true},{"n":89,"title":"Lady Killers II","artist":"G-Eazy","album":"Lady Killers II","duration":"4:58","explicit":true},{"n":90,"title":"ALL MINE","artist":"Brent Faiyaz","album":"WASTELAND","duration":"3:36","explicit":true},{"n":91,"title":"Tumblr Girls (feat. Christoph Andersson)","artist":"G-Eazy, Christoph Andersson","album":"These Things Happen","duration":"4:16","explicit":true},{"n":92,"title":"No One Noticed (Extended Spanish)","artist":"The Marías","album":"No One Noticed (Extended)","duration":"4:44","explicit":false},{"n":93,"title":"What More Can I Say","artist":"The Notations","album":"Still Here: 1967-1973","duration":"3:21","explicit":false},{"n":94,"title":"Cupid's Chokehold / Breakfast in America","artist":"Gym Class Heroes","album":"The Papercut Chronicles","duration":"4:04","explicit":false},{"n":95,"title":"D>E>A>T>H>M>E>T>A>L","artist":"Panchiko","album":"D>E>A>T>H>M>E>T>A>L","duration":"4:22","explicit":false}];


const $=id=>document.getElementById(id), rows=[...document.querySelectorAll('.track')], filters=[...document.querySelectorAll('.filter')];
let saved=new Set(), mode='all', current=null, toastTimer;
try{const data=JSON.parse(localStorage.getItem('arq-saved-v1')||'[]');if(Array.isArray(data))saved=new Set(data.filter(n=>Number.isInteger(n)&&n>=1&&n<=95));}catch{}
const loveNotes={"2": "Your number one song on Spotify Wrapped this year.", "7": "The song you gave me.", "9": "We listened to this on the bus in Malta.", "10": "I really like this song. You put me on to it.", "13": "Yeah, the title says it all. All I want is uuu.", "20": "The song I gave to you.", "24": "You’re the prettiest girl.", "26": "Uziiii, wake uppp!", "36": "We listened to this on the bus in Malta too.", "40": "On the highway and I’m thinking that I love her.", "56": "You’re the right one, baby.", "60": "I get those goosebumps every time, yeah.", "69": "Dirty lemonadee", "75": "I know that I love youu.", "78": "It tastes sweet.", "88": "I do.", "90": "You’re all mine."};
const songFacts={
 "1": [
  "The three credited composers behind the opening track are Donald Glover, Ludwig Göransson and Zac Rae.",
  "https://www.youtube.com/watch?v=ZiIjLL9wq4Q"
 ],
 "2": [
  "PARTYNEXTDOOR produced this one himself and shares the engineering credits with Noel Cadastre.",
  "https://www.youtube.com/watch?v=moQV4FEjYo8"
 ],
 "3": [
  "Ariana Grande confirmed that Mac Miller wrote “Cinderella” about her.",
  "https://www.eonline.com/news/996769/ariana-grande-fans-think-imagine-is-about-mac-miller"
 ],
 "4": [
  "The title is a map clue. The video takes you through a night on Manhattan’s Lower East Side.",
  "https://hiphopwired.com/207252/childish-gambino-l-e-s-video/"
 ],
 "5": [
  "Pau Donés met the woman who inspired “La Flaca” on a trip to Havana in 1995.",
  "https://www.latercera.com/culto/2020/06/09/jarabe-de-palo-la-verdadera-historia-de-la-flaca/"
 ],
 "6": [
  "This recording earned Jeff Buckley a Grammy nomination for Best Male Rock Vocal Performance in 1999.",
  "https://www.grammy.com/songs/everybody-here-wants-you-track/"
 ],
 "7": [
  "At 1:59, Clairo’s little love song slips under two minutes by a single second. She released it as a standalone single in April 2017.",
  "https://music.apple.com/us/album/2-hold-u-single/1276317462"
 ],
 "8": [
  "Deftones made an acoustic version too. Try it back to back with this one and listen to how the guitar changes the mood.",
  "https://www.youtube.com/watch?v=tl_810fWawM"
 ],
 "9": [
  "Timbaland worked on both the production and the mix. His writing credit is under his real name, Timothy Mosley.",
  "https://www.youtube.com/watch?v=6ij_AfmpCdg"
 ],
 "10": [
  "Blession took on three studio jobs here, producing, mixing and engineering the track.",
  "https://www.youtube.com/watch?v=xqGYCEDlh64"
 ],
 "11": [
  "That voice floating through the beat comes from Miguel’s “Girl with the Tattoo Enter.Lewd”. Miguel turns up again two tracks later.",
  "https://www.yahoo.com/entertainment/partynextdoor-break-toronto-becomes-first-234328620.html"
 ],
 "12": [
  "“Jonny” gets a second ending. Faye Webster revisits it as a spoken-word piece, and she performed both versions at her Tiny Desk concert.",
  "https://www.youtube.com/watch?v=1ul9aWg0AQo"
 ],
 "13": [
  "Salaam Remi played drums, bass and guitar on this track. That’s a whole rhythm section in one person.",
  "https://www.youtube.com/watch?v=O1r16NYKniY"
 ],
 "14": [
  "Pi’erre Bourne made the beat. Listen for the way the high synth line keeps looping under Carti’s voice.",
  "https://www.youtube.com/watch?v=mAxEIsWJ2xA"
 ],
 "15": [
  "In concert, Robe and Iñaki would turn to face each other to play the opening guitar chords.",
  "https://elpais.com/cultura/2021-12-20/extremoduro-sus-12-mejores-canciones-y-la-historia-que-cuentan.html%3FoutputType%3Damp"
 ],
 "16": [
  "Greg Gonzalez sang, played both electric and acoustic guitar, and recorded the track himself in Brooklyn.",
  "https://www.cigarettesaftersex.com/record/apocalypse"
 ],
 "17": [
  "The rhythm here is cumbia. Santiago Tavella takes the lead as a guy trying very hard to deny he’s in love.",
  "https://www.elpais.com.uy/tvshow/musica/las-cinco-canciones-mas-iconicas-de-santiago-tavella-para-despedir-su-etapa-con-el-cuarteto-de-nos"
 ],
 "18": [
  "Billie Joe Armstrong wrote this love song for his wife. He worked it out on the piano before singing it.",
  "https://greenday.fm/music/songs/last-night-on-earth/"
 ],
 "19": [
  "The other voice that slips into the song belongs to Carly Holt, guitarist Adam Hann’s wife.",
  "https://www.thecrimson.com/article/2022/10/25/the-1975-being-funny-in-a-foreign-language-album-review/"
 ],
 "20": [
  "Nick Mira produced this one. Both benny blanco and Cashmere Cat helped record and mix it.",
  "https://www.youtube.com/watch?v=pSEzTqtuer0"
 ],
 "21": [
  "Clairo named this song after the snack she was eating while making the demo.",
  "https://i-d.co/article/clairo-new-album-interview-bags-immunity/"
 ],
 "22": [
  "Daniel Kim wrote the music and lyrics, then played guitar, piano and synths. This song opens the B-side of the album.",
  "https://music.bugs.co.kr/album/4085672"
 ],
 "23": [
  "These words started as a poem by John Cooper Clarke. He even performed it for Arctic Monkeys’ own YouTube channel.",
  "https://www.nme.com/news/music/arctic-monkeys-97-1234724"
 ],
 "24": [
  "Clairo made the bedroom webcam video in about 30 minutes, on a whim.",
  "https://www.vice.com/en/article/how-to-become-a-pop-star-without-leaving-your-bedroom/"
 ],
 "25": [
  "Want to tap along? Beatport lists the original mix at 97 beats per minute, in E-flat major.",
  "https://www.beatport.com/track/she-fed-me-brownies-on-the-sofa/30772756"
 ],
 "26": [
  "“20 Min” was one of four extra tracks added to the deluxe edition of Luv Is Rage 2.",
  "https://www.complex.com/music/a/cmplxjoshua-espinoza/stream-lil-uzi-vert-luv-rage-2-deluxe-edition"
 ],
 "27": [
  "This is the last song in the “Baby Pluto” section of Eternal Atake, just before Uzi switches personas.",
  "https://rate.fm/song/02058d95-8361-4644-962a-2809926d0869"
 ],
 "28": [
  "Steve Lacy put this song on Bandcamp on February 15, 2015, the day after Valentine’s Day. He wrote and produced it himself.",
  "https://stevelacy.bandcamp.com/track/c-u-girl"
 ],
 "29": [
  "The initials are a little childhood throwback. They stand for “Head, Shoulders, Knees, Toes”.",
  "https://www.idntimes.com/korea/kpop/lirik-lagu-hskt-lee-hi-ft-wonstein-jadi-tren-tiktok-00-dfnzv-32rngg"
 ],
 "30": [
  "Listen for two very different references here — a sample of Plan B’s “Bellaqueo” and a nod to Brazilian football legend Ronaldo.",
  "https://www.lacuarta.com/urbana/noticia/muy-aesthetic-young-cister-estreno-miau/IYTUFIKX4ZF3DHD4VD4K26Y5WA/"
 ],
 "31": [
  "Miguel remembers the first verse coming out almost by itself as soon as the music started.",
  "https://youknowigotsoul.com/interview-miguel-talks-origin-of-1-single-sure-thing-writing-naked-surrounded-by-a-flock-of-geese-growth-as-artist"
 ],
 "32": [
  "The two Fiscellas in the writing credits are brothers. They started Hotel Ugly in 2019 so they could make music together.",
  "https://www.newhoustonmusic.com/2022/04/24/hotel-ugly-talks-houston/",
  "https://www.youtube.com/watch?v=a24EUd0zeqI"
 ],
 "33": [
  "In the video, actor Dan Fogler dresses up as Marilyn Monroe, Eminem, Britney Spears and even the band’s own Peter Steele.",
  "https://shop.revolvermag.com/blogs/news/25-greatest-type-o-negative-songs"
 ],
 "34": [
  "Radiohead recorded “Let Down” at 3 a.m. in a grand ballroom.",
  "https://www.musicradar.com/artists/if-the-point-of-radiohead-songs-isnt-to-make-you-feel-good-what-is-their-music-for-a-music-professor-breaks-down-the-theory-behind-radioheads-let-down"
 ],
 "35": [
  "Eloy uploaded the remix video with Zion, Jowell and Randy to his own YouTube channel way back in September 2008.",
  "https://www.youtube.com/watch?v=HAc3f0BUfo0"
 ],
 "36": [
  "Jeremih first heard this on the radio while driving down Michigan Avenue in Chicago, the same street where he’d made it.",
  "https://www.udiscovermusic.com/stories/jeremih-birthday-sex/"
 ],
 "37": [
  "Listen closely behind Ariana. Victoria Monét and Tayla Parx both sing backing vocals and helped produce the vocals.",
  "https://www.youtube.com/watch?v=bGY7Vae7pwc"
 ],
 "38": [
  "The video for “So Payaso” won Best Music Video at the very first Premios de la Música in Spain.",
  "https://www.teecketing.com/blog/destacamos-10-videoclips-espanoles-de-los-90"
 ],
 "39": [
  "The video features real secrets from PostSecret, a project where people mail in anonymous confessions on postcards.",
  "https://museum.postsecret.com/video-secret/the-all-american-rejects-dirty-little-secret/",
  "https://en.wikipedia.org/wiki/Dirty_Little_Secret"
 ],
 "40": [
  "This is the opening track on OCTANE. Listen for the fuzzy funk-rock intro before the production shifts gears.",
  "https://music.apple.com/us/album/octane/1873189459"
 ],
 "41": [
  "Laufey wrote “Magnolia” in London while thinking about friends who couldn’t see how beautiful they were.",
  "https://1883magazine.com/laufey/"
 ],
 "42": [
  "Bruno Mars had already helped write a No. 1 hit for Flo Rida, “Right Round”. On this chart-topper you hear him sing, too.",
  "https://www.grammy.com/news/out-of-this-world/"
 ],
 "43": [
  "Radiohead had a demo of this song back in 1990. Five years later, it turned up on the “Fake Plastic Trees” CD single.",
  "https://www.greenplastic.info/radiohead-lyrics/b-sides-and-other-non-album-songs/how-can-you-be-sure/"
 ],
 "44": [
  "If the tune sounds familiar, you might be hearing a piece of Spandau Ballet’s 1980s hit “True”.",
  "https://rate.fm/song/ad6dc48b-b512-4bd9-9fbb-0e912f415cc1"
 ],
 "45": [
  "The singer, lyricist, composer and producer are all the same person here. Jack Murnin did all four.",
  "https://www.youtube.com/watch?v=Y6HuNxMe0Z4"
 ],
 "46": [
  "Dexter and the Moonrocks picked this song for their late-night TV debut on Jimmy Fallon’s Tonight Show.",
  "https://www.serialmusic.com.au/announcements/dexter-and-the-moonrocks"
 ],
 "47": [
  "Zacari remembers playing Kendrick about four songs in the studio. Kendrick chose the very last one he heard.",
  "https://www.mic.com/articles/174257/who-is-zacari-3-things-to-know-about-newcomer-featured-on-kendrick-lamar-s-damn"
 ],
 "48": [
  "Pharrell and Chad Hugo are credited separately as composers and together as the production duo The Neptunes.",
  "https://www.youtube.com/watch?v=VsAdiRd2joo"
 ],
 "49": [
  "Babyface wrote the song, programmed the drums, played keyboards and even sang in the background.",
  "https://www.youtube.com/watch?v=DYvfcNzZQDk"
 ],
 "50": [
  "Omar Apollo said the part in parentheses struck a chord because it’s the sort of thing you tell yourself to move on.",
  "https://www.grammy.com/news/omar-apollo-evergreen-ivory-interview-video-2023-grammys-meet-first-time-nominee/"
 ],
 "51": [
  "An actual Beatle joined the Mannequin Challenge. Paul McCartney froze in place to “Black Beatles”, a song that mentions him by name.",
  "https://www.paulmccartney.com/news/watch-pauls-mannequin-challenge"
 ],
 "52": [
  "Paperboy Fabe told The FADER that Brent Faiyaz was like a brother to him when they worked on this breakup song.",
  "https://www.thefader.com/2017/05/12/paperboy-fabe-brent-faiyaz-language"
 ],
 "53": [
  "This song and “Niña Elegante” at track 65 share a composer, Bryant Ernesto Castellanos Cruz.",
  "https://www.youtube.com/watch?v=lRP7b8bl6l4",
  "https://www.youtube.com/watch?v=-mBRtC7KhzI"
 ],
 "54": [
  "More than a decade separates the releases of “TBH” and “Dreamin”. PARTYNEXTDOOR produced both himself.",
  "https://audiomack.com/partynextdoor/album/dreamin",
  "https://www.youtube.com/watch?v=moQV4FEjYo8",
  "https://www.youtube.com/watch?v=QHx1-CM1nvk"
 ],
 "55": [
  "Look past the band name and you’ll find True and Spirit Bonewitz credited alongside Danny Nogueiras and Julian Frillici.",
  "https://www.youtube.com/watch?v=NoDNW3K_QbE"
 ],
 "56": [
  "The band filmed this video in Norman, Oklahoma. Jacob Theriot even gets a separate credit for designing the titles.",
  "https://www.youtube.com/watch?v=Y_hdQXQfsNg"
 ],
 "57": [
  "Look for Dennis Haskins in the school-themed video. He played Principal Belding on Saved by the Bell.",
  "https://www.sonymusic.ca/press_release/khalid-releases-music-video-for-young-dumb-broke-today"
 ],
 "58": [
  "The official rooftop video combines two performances of the song from the same day, January 30, 1969.",
  "https://www.thebeatles.com/dont-let-me-down-0"
 ],
 "59": [
  "The video reimagines a love song between two people as a love song from Mac to himself.",
  "https://www.nowness.com/films/mac-demarco-my-kind-of-woman/"
 ],
 "60": [
  "Travis Scott performed “goosebumps” 14 times at a single show in Oklahoma City in 2017.",
  "https://www.youtube.com/watch?v=pNjLMFrQAvw"
 ],
 "61": [
  "Jósean Log calls his ukulele-driven style “pop guapachoso”. On “Doma” he leans into a more electronic pop sound.",
  "https://revistakuadro.com/pop-fresco-y-guapachoso-a-la-orden/"
 ],
 "62": [
  "Producer Dun Deal used Auto-Tune to soften Gucci Mane’s voice on this Trap House III track.",
  "https://readdork.com/track/gucci-mane-point-in-my-life"
 ],
 "63": [
  "This track shares two studio credits with Ariana Grande’s “needy”. John Hanes engineered both, and Serban Ghenea mixed them.",
  "https://www.youtube.com/watch?v=dfShAV90250",
  "https://www.youtube.com/watch?v=bGY7Vae7pwc"
 ],
 "64": [
  "There’s another version of this song where Yandel joins Ozuna. They released a lyric video for the remix.",
  "https://www.youtube.com/watch?v=WaZCYP-qSIA"
 ],
 "65": [
  "Only 103 days separate La Santa Grifa’s two songs on this playlist. “Sabanas Blancas” came out in July 2023 and this one followed in October.",
  "https://www.youtube.com/watch?v=-mBRtC7KhzI",
  "https://www.youtube.com/watch?v=lRP7b8bl6l4"
 ],
 "66": [
  "The giant drum kit in the video comes with a musical surprise. The intro is actually another Hall & Oates track, “Dance on Your Knees”.",
  "https://rock-reflections.com/pt/blogs/videos-lyrics-facts/hall-oates-out-of-touch"
 ],
 "67": [
  "Sledgren produced the track, while PARTYNEXTDOOR handled both recording and mixing.",
  "https://www.youtube.com/watch?v=pkw-kzBYE8s"
 ],
 "68": [
  "The producer credit says Budd Dwyer. That’s an alias used by Scrim, one half of the duo.",
  "https://www.youtube.com/watch?v=81uYuA1N4Qo",
  "https://www.post-gazette.com/ae/music/2023/09/12/suicideboys-grey-tour-ppg-paints-arena/stories/202309120019/"
 ],
 "69": [
  "Listen for David Hughes on bass. One of the producers, 206DEREK, also engineered and mixed the song.",
  "https://www.youtube.com/watch?v=9aEmqlZ8uEg"
 ],
 "70": [
  "Alex Stephens launched Strawberry Guy with this very song, putting it on SoundCloud in 2018.",
  "https://underground-england.com/strawberry-guy-bedroom-pop/"
 ],
 "71": [
  "There’s a Red Velvet remix of this track too. The K-pop group joins Ellie Goulding and Diplo on that version.",
  "https://www.youtube.com/watch?v=bv9Pka9NR-E"
 ],
 "72": [
  "Both KAROL G and rusowsky worked on the production alongside Tainy and Omer Fedi.",
  "https://www.youtube.com/watch?v=ljAH6jNaApU"
 ],
 "73": [
  "Counting Crows earned an Oscar nomination for this Shrek 2 song and were invited to perform it at the 2005 ceremony.",
  "https://digitalcollections.oscars.org/digital/api/collection/p15759coll9/id/11248/download#page=1"
 ],
 "74": [
  "The same three names turn up under both production and programming on this track — CV, Maru and Sapjer.",
  "https://www.youtube.com/watch?v=g1yLv1VCkwg"
 ],
 "75": [
  "Travis Scott said this was one of the last songs he recorded for UTOPIA.",
  "https://pitchfork.com/news/watch-travis-scotts-livestreamed-utopia-concert-at-romes-circus-maximus/"
 ],
 "76": [
  "Check the fine print on this single and “IMPULSIVE”, two tracks earlier. Both releases credit the label LISTEN TO THE KIDS.",
  "https://music.apple.com/us/album/superposition-single/6822993274",
  "https://www.youtube.com/watch?v=g1yLv1VCkwg"
 ],
 "77": [
  "Tate McRae explained on The Tonight Show that the woman in this song refuses to let anyone box her in.",
  "https://ca.billboard.com/music/pop/tate-mcrae-housewife-easter-eggs"
 ],
 "78": [
  "206DEREK recorded and mixed this song. Nine tracks earlier, on “Excavator”, you’ll also find him in the production credits.",
  "https://www.youtube.com/watch?v=_pqiY9FbWd8",
  "https://www.youtube.com/watch?v=9aEmqlZ8uEg"
 ],
 "79": [
  "“Who Shot Cupid?” arrived just over three weeks after Valentine’s Day, on March 8, 2019, as part of Death Race for Love.",
  "https://www.youtube.com/watch?v=glOhTn_MSl4"
 ],
 "80": [
  "Watch who’s driving in the video. The two leads trade places behind the wheel as the balance of their relationship shifts.",
  "https://www.thefloormag.com/post/childish-gambino-merging-minutes-music-videos"
 ],
 "81": [
  "María Zardoya imagined a daughter she and her former partner might have had. She gave her the name Sienna.",
  "https://www.youtube.com/watch?v=Md-8so6UScs"
 ],
 "82": [
  "The title promises a party anthem, but listen to what actually carries it — piano, gentle acoustic strumming and Alex Turner’s croon.",
  "https://pitchfork.com/reviews/albums/18386-arctic-monkeys-am"
 ],
 "83": [
  "Both singers doubled as producers. The writing credits use their full names, Idris Vicuña and James Dent May Jr.",
  "https://www.youtube.com/watch?v=BoKPa1wXAAQ"
 ],
 "84": [
  "The animated music video was made by CRUX. Frederick Venet directed it and Natia Sopromadze wrote the script.",
  "https://www.youtube.com/watch?v=7RWbq-lbBlk"
 ],
 "85": [
  "The band’s bassist Randall Miller also designed the cover, using a photograph by Resa Rot.",
  "https://www.cigarettesaftersex.com/record/k"
 ],
 "86": [
  "“Sweet”, “K.” and “Apocalypse” were all recorded in Brooklyn in December 2015. Two of them ended up side by side on this playlist.",
  "https://www.cigarettesaftersex.com/record/sweet",
  "https://www.cigarettesaftersex.com/record/k",
  "https://www.cigarettesaftersex.com/record/apocalypse"
 ],
 "87": [
  "Fans heard a demo in 2017 before Sonder released the finished song in 2018.",
  "https://hypebeast.com/2018/2/sonder-one-night-only",
  "https://www.youtube.com/watch?v=vNBNIce9XDM"
 ],
 "88": [
  "Lil Wayne remembers Future sending him the track with the hook already on it.",
  "https://www.lilwaynehq.com/2013/02/lil-wayne-talks-concept-of-love-me-video-on-set-with-future-drake/"
 ],
 "89": [
  "The “II” is a remix by Christoph Andersson. You’ll see his name again on “Tumblr Girls” two songs later.",
  "https://www.youtube.com/watch?v=i9L_Ew4t1xg"
 ],
 "90": [
  "The video stars model Joan Smalls and has two directors, Lone Wolf and Mark Peaced.",
  "https://ratedrnb.com/2022/10/brent-faiyaz-video-for-all-mine-stars-supermodel-joan-smalls/"
 ],
 "91": [
  "G-Eazy gave “Tumblr Girls” a sequel. It’s called “Running Wild (Tumblr Girls 2)” and features Kossisko.",
  "https://www.youtube.com/watch?v=f0uOJCotU8o"
 ],
 "92": [
  "The Marías made two extended versions of this song, one in English and one in Spanish. You’ve got the Spanish one here.",
  "https://tidal.com/album/398495679"
 ],
 "93": [
  "The Notations turn up in the sample credits for another song with exactly the same title, by NxWorries.",
  "https://music.apple.com/us/song/1828291900"
 ],
 "94": [
  "That chorus brings two generations together. Fall Out Boy’s Patrick Stump sings on a track that samples Supertramp’s “Breakfast in America”.",
  "https://www.spinmagazine.com/2006/10/gym-class-heroes-add-cupid-sophomore-album/"
 ],
 "95": [
  "A 49p CD in a Nottingham charity shop helped bring Panchiko back together. Its damaged sound became part of the mystery.",
  "https://leftlion.co.uk/features/2021/12/gig-review-panchiko-at-metronome/",
  "https://www.pastemagazine.com/music/panchiko/interview-deathmetal"
 ]
};

;
const root=document.documentElement, pref=matchMedia('(prefers-reduced-motion: reduce)'), stage=document.querySelector('.album-stage');
let paused=false;
try{paused=localStorage.getItem('arq-pause')==='yes'}catch{}
function motionState(){
 root.classList.toggle('still',paused||pref.matches);
 $('motion').innerHTML=paused?'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M7 4v16l13-8Z"/></svg>':'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M8 5v14M16 5v14"/></svg>';
 $('motion').setAttribute('aria-label',paused?'Resume animations':'Pause animations');
 $('motion').title=$('motion').getAttribute('aria-label');
 if(paused||pref.matches){stage.style.transform='';document.getAnimations?.().forEach(a=>a.cancel())}
}
motionState();pref.addEventListener?.('change',motionState);
$('motion').onclick=()=>{paused=!paused;motionState();try{localStorage.setItem('arq-pause',paused?'yes':'no')}catch{}};
const moving=()=>!paused&&!pref.matches;
function animate(el,frames,ms=360){if(moving()&&el.animate)el.animate(frames,{duration:ms,easing:'cubic-bezier(.2,.75,.25,1)'})}
if('IntersectionObserver'in window){
 const hero=document.querySelector('.hero');
 new IntersectionObserver(([entry])=>hero.classList.toggle('offscreen',!entry.isIntersecting)).observe(hero);
}
stage.onpointermove=e=>{
 if(!moving()||e.pointerType!=='mouse')return;
 const r=stage.getBoundingClientRect();
 stage.style.transform='perspective(950px) rotateY('+((e.clientX-r.left)/r.width-.5)*18+'deg) rotateX('+(.5-(e.clientY-r.top)/r.height)*14+'deg)';
};
stage.onpointerleave=()=>stage.style.transform='';

const allMessage='wow u really like every song hehehe';
let cancelCelebration=()=>{};
function celebrateAll(){
 const layer=document.createElement('div'),canvas=document.createElement('canvas');
 layer.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:20000;display:grid;place-items:center;user-select:none';
 layer.setAttribute('role','status');canvas.setAttribute('aria-hidden','true');
 const sr=document.createElement('span');sr.style.cssText='position:absolute;clip-path:inset(100%)';
 layer.append(canvas,sr);
 ($('detail').open?$('detail'):document.body).append(layer);
 sr.textContent=allMessage;
 canvas.width=900;canvas.height=900;
 canvas.style.cssText='width:min(98vw,90vh,450px);height:auto;max-width:none';
 const ctx=canvas.getContext('2d');
 let frame,timeout;
 cancelCelebration=()=>{cancelAnimationFrame(frame);clearTimeout(timeout);layer.remove();cancelCelebration=()=>{}};
 const start=performance.now();
 function loop(now){
   if(!moving()){paintReward(ctx,1.6);timeout=setTimeout(cancelCelebration,3000);return}
   const t=(now-start)/1000;
   if(t>=4.1){cancelCelebration();return}
   paintReward(ctx,t);frame=requestAnimationFrame(loop);
 }
 loop(start);
}
const ring=[];
for(let i=0;i<TRACKS.length;i++){
 const u=i/TRACKS.length,side=u<.5?1:-1,f=2*Math.min(u,1-u),lower=f<.56;
 const t=lower?f/.56:(f-.56)/.44,q=1-t;
 const cubic=(a,b,c,d)=>a*q**3+3*b*t*q*q+3*c*t*t*q+d*t**3;
 const scale=i%2?1.10:1.23;
 ring.push([side*scale*(lower?cubic(0,26,148,148):cubic(148,148,57,0)),scale*(lower?cubic(140,120,47,-40):cubic(-40,-123,-145,-85))]);
}
function paintReward(c,t){
 const ease=(a,b)=>{const v=Math.max(0,Math.min(1,(t-a)/(b-a)));return v*v*(3-2*v)};
 const {sin,cos,PI}=Math;
 c.setTransform(2.25,0,0,2.25,450,450);c.clearRect(-200,-200,400,400);
 const size=ease(.35,.94)+.07*sin(PI*ease(.84,1.24))+.04*sin(PI*ease(1.4,1.82));
 c.save();c.globalAlpha=ease(.35,.92)*(1-ease(3.05,3.6));c.scale(size,size);
 const heart=new Path2D('M0 140 C-26 120 -148 47 -148 -40 C-148 -123 -57 -145 0 -85 C57 -145 148 -123 148 -40 C148 47 26 120 0 140 Z');
 c.shadowColor='#9a1f5555';c.shadowBlur=40;c.fillStyle='#fff6f2';c.fill(heart);c.shadowBlur=0;
 c.lineWidth=9;c.strokeStyle='#fff6f2';c.stroke(heart);c.strokeStyle='#ed7799';c.lineWidth=2;c.stroke(heart);
 c.textAlign='center';c.fillStyle='#93284e';c.font='bold 25px sans-serif';
 c.fillText('wow u really like',0,-23,219);c.fillText('every song',0,7,186);
 c.fillStyle='#d34675';c.font='italic bold 23px Georgia, serif';c.fillText('hehehe',0,37);
 c.font='bold 15px sans-serif';c.fillText('♥',0,69);c.restore();
 // One tiny heart per song, alternating between two rings.
 const dot=new Path2D('M0 6 C-14 -3 -5 -10 0 -4 C5 -10 14 -3 0 6');
 for(let i=0;i<TRACKS.length;i++){
   const a=2*PI*i/TRACKS.length,b=a*17;
   const enter=ease((i%9)*.042,.86+(i%9)*.042),exit=ease(2.95+(i%7)*.045,4.05);
   const [x,y]=ring[i];
   c.save();c.globalAlpha=enter*(1-exit);
   c.translate(x*enter+190*cos(b)*(1-enter)+exit*60*sin(b),y*enter+185*sin(b)*(1-enter)-exit*155);
   const s=(i%2?.78:1.04)+.13*sin(5*t+i);c.rotate(.28*sin(a*4+t)+exit*3);c.scale(s,s);
   c.fillStyle=['#d73366','#ff91b2','#f75087','#ffb3cc','#bc2856'][i%5];c.fill(dot);c.restore();
 }
}

function burst(el){
 if(!moving()||!el.animate)return;
 const box=el.getBoundingClientRect();
 animate(el,[{scale:1},{scale:1.36,offset:.35},{scale:1}],420);
 for(let i=0;i<8;i++){
 const star=document.createElement('span'),a=i*Math.PI/4;
 star.textContent=i%2?'♥':'✦';star.setAttribute('aria-hidden','true');
 star.style.cssText='position:fixed;pointer-events:none;z-index:100;color:#e34b81;font-size:14px;left:'+(box.left+box.width/2-6)+'px;top:'+(box.top+box.height/2-8)+'px';
 (el.closest('dialog')||document.body).append(star);
 animate(star,[{transform:'scale(.5)'},{transform:'translate('+Math.cos(a)*38+'px,'+(Math.sin(a)*34-12)+'px) scale(1.2)',opacity:1,offset:.55},{transform:'translate('+Math.cos(a)*50+'px,'+(Math.sin(a)*42-25)+'px) scale(.45)',opacity:0}],610);
 setTimeout(()=>star.remove(),620)
 }
}

if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
 let i=0;for(const {target,isIntersecting} of entries)if(isIntersecting){
 observer.unobserve(target);
 if(moving()){target.style.setProperty('--delay',Math.min(i++,5)*35+'ms');target.classList.add('arrive')}
 }},{rootMargin:'0px 0px 12px'});
 rows.forEach(r=>observer.observe(r));
}

const sheet=$('detail'), tools=document.querySelector('.tools'), searchBox=$('search');
const pad=n=>String(n).padStart(2,'0');
const normalize=s=>s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f’']/g,'').replace(/\$/g,'s').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const catalogue=TRACKS.map(t=>{
 const text=normalize(t.title+' '+t.artist+' '+t.album);
 return {text,compact:text.replaceAll(' ',''),button:rows[t.n-1].querySelector('.heart')};
});
let visible=[], onlyNotes=false, shuffle=[], lastPick=0, reading=false;
function notify(message){
 clearTimeout(toastTimer);
 $('toast').hidden=$('sheet-toast').hidden=true;
 const el=sheet.open?$('sheet-toast'):$('toast');
 el.textContent=message;
 el.hidden=false;
 toastTimer=setTimeout(()=>el.hidden=true,2050);
}
function updateActions(){
 const single=visible.length===1&&visible[0]===current?.n;
 $('prevTrack').disabled=$('nextTrack').disabled=!visible.length||single;
 if(!current)return;
 const on=saved.has(current.n);
 $('detail-save').setAttribute('aria-pressed',String(on));
 $('detail-save').setAttribute('aria-label',on?'Remove from saved':'Save this song');
}
function refresh(){
 const raw=searchBox.value.trim(), number=/^#?\d{1,2}$/.test(raw)?Number(raw.replace('#','')):null;
 const q=/^(rafi|aarya|forever)$/i.test(raw)?'':normalize(raw);
 const terms=q.split(' '), next=[];
 for(const [i,row] of rows.entries()){
   const {n,title}=TRACKS[i], {text,compact,button}=catalogue[i], on=saved.has(n);
   const matches=number===null?terms.every(part=>text.includes(part)||compact.includes(part)):n===number||(!raw.startsWith('#')&&text.includes(q));
   const show=matches&&(mode==='all'||on)&&(!onlyNotes||!!loveNotes[n]);
   if(row.hidden===show)row.hidden=!show;
   if(show)next.push(n);
   if(button.getAttribute('aria-pressed')!==String(on)){
     button.setAttribute('aria-pressed',String(on));
     button.setAttribute('aria-label',(on?'Remove from saved: ':'Save song: ')+title);
   }
 }
 if(next.join()!==visible.join())shuffle=[];
 visible=next;
 const count=next.length, filtered=mode==='saved'||onlyNotes||q!=='';
 $('all-loved').hidden=mode!=='saved'||saved.size!==TRACKS.length;
 $('saved-count').textContent=saved.size||'';
 $('results').hidden=!filtered;
 $('results').textContent=count+' '+(count===1?'song':'songs');
 $('notes-only').setAttribute('aria-pressed',String(onlyNotes));
 $('notes-only').querySelector('span').textContent=onlyNotes?'Notes only':Object.keys(loveNotes).length+' notes for you';
 $('empty').hidden=count>0;
 document.querySelector('.list-end').hidden=!count||filtered;
 const emptySaved=mode==='saved'&&!saved.size;
 $('empty').querySelector('h3').textContent=emptySaved?'No saved songs yet':'No matches';
 $('empty-text').textContent=emptySaved?'Tap the heart next to a song to save it here.':onlyNotes?'Try another search or turn off Notes only.':'Try a different song, artist or album.';
 $('clear').hidden=!searchBox.value;
 for(const f of filters){
   const active=f.dataset.filter===mode;
   f.classList.toggle('active',active);
   f.setAttribute('aria-pressed',String(active));
 }
 $('randomTrack').disabled=!count;
 updateActions();
 scheduleRead();
}
function toggle(n,button){
 if(saved.has(n)){
   saved.delete(n);cancelCelebration();notify('Removed from saved');
 }else{
   saved.add(n);
   if(saved.size!==TRACKS.length){notify('Saved with love ♡');burst(button)}
   else $('toast').hidden=$('sheet-toast').hidden=true;
 }
 try{localStorage.setItem('arq-saved-v1',JSON.stringify([...saved]))}
 catch{notify('Changes will last until you close this page')}
 refresh();
 if(saved.size===TRACKS.length)celebrateAll();
}
addEventListener('storage',e=>{
 if(e.key!=='arq-saved-v1'&&e.key!==null)return;
 try{
  const data=JSON.parse(e.newValue||'[]');
  if(Array.isArray(data)){saved=new Set(data.filter(n=>Number.isInteger(n)&&TRACKS[n-1]));refresh()}
 }catch{}
});
function alignList(){
 const top=$('tracklist').getBoundingClientRect().top;
 if(top<0||top>innerHeight*.28)window.scrollTo({top:Math.max(0,scrollY+top),behavior:'instant'});
}
searchBox.addEventListener('input',()=>{refresh();alignList()});
searchBox.addEventListener('keydown',e=>{if(e.key==='Enter'){searchBox.blur();alignList()}});
$('clear').onclick=()=>{searchBox.value='';refresh();alignList();searchBox.focus({preventScroll:true})};
for(const f of filters)f.onclick=()=>{mode=mode==='all'?'saved':'all';refresh();alignList()};
$('notes-only').onclick=()=>{onlyNotes=!onlyNotes;refresh();alignList()};
$('reset').onclick=()=>{
 mode='all';onlyNotes=false;searchBox.value='';refresh();alignList();
 $('tracklist').focus({preventScroll:true});
};
function scheduleRead(){
 if(reading)return;
 reading=true;
 requestAnimationFrame(()=>{
   reading=false;
   const rect=$('tracks').getBoundingClientRect(), pinned=tools.getBoundingClientRect().top<=1;
   root.style.setProperty('--read',!visible.length?0:Math.max(0,Math.min(1,(innerHeight-rect.top)/Math.max(1,rect.height))));
   tools.classList.toggle('pinned',pinned);
   $('up').hidden=scrollY<Math.max(650,innerHeight*.9);
 });
}
addEventListener('scroll',scheduleRead,{passive:true});addEventListener('resize',scheduleRead);
if('ResizeObserver'in window)new ResizeObserver(scheduleRead).observe($('tracks'));
$('up').onclick=()=>{
 $('top').focus({preventScroll:true});
 window.scrollTo({top:0,behavior:moving()?'smooth':'instant'});
};
async function copyText(text){
 if(navigator.clipboard&&window.isSecureContext){
  try{await navigator.clipboard.writeText(text);return true}catch{}
 }
 const area=document.createElement('textarea'),prior=document.activeElement;
 area.value=text;area.readOnly=true;
 area.style.cssText='position:fixed;left:0;top:0;opacity:0;pointer-events:none';
 (sheet.open?sheet:document.body).append(area);
 area.select();let ok=false;
 try{ok=document.execCommand('copy')}catch{}
 area.remove();prior?.focus({preventScroll:true});return ok;
}
$('copy').onclick=async()=>{
 const text='FAVOURITE SONGS ♡\n'+TRACKS.map(t=>pad(t.n)+'. '+t.title+' — '+t.artist+' ('+t.duration+')').join('\n');
 notify(await copyText(text)?'Full tracklist copied':'Could not copy on this browser');
};
async function shareBook(t){
 const base=location.protocol==='file:'?'https://rafi-999.github.io/favourite-songs-aarya/':location.origin+location.pathname;
 const url=base+(t?'#track-'+pad(t.n):''), title='Favourite Songs ♡';
 const text=t?t.title+' — '+t.artist:'The AR-Q digital booklet';
 if(navigator.share){
  try{await navigator.share({title,text,url});return}catch(e){if(e.name==='AbortError')return}
 }
 notify(await copyText(url)?(t?'Song link copied':'Website link copied'):'Could not copy this link');
}
$('share').onclick=()=>shareBook();
$('send-track').onclick=()=>shareBook(current);

function showFact(n){
 const section=$('song-fact'),links=$('fact-links'),item=songFacts[n];
 section.hidden=!item;
 links.replaceChildren();
 $('fact-text').textContent=item?.[0]||'';
 if(!item)return;
 item.slice(1).forEach((url,i)=>{
   const link=document.createElement('a');
   link.href=url;link.target='_blank';link.rel='noopener noreferrer';
   const domain=new URL(url).hostname.replace(/^www[.]/,'');
   link.textContent=domain;
   link.title=domain;link.setAttribute('aria-label','Source '+(i+1)+' on '+domain+' (opens in new tab)');
   links.append(link)
 })
}
$('detail').addEventListener('close',()=>{$('song-fact').open=false});
function showNote(n){
 const box=$('love-note');
 box.open=false;
 box.hidden=!loveNotes[n];
 $('love-message').textContent=loveNotes[n]||'';
}

const songHash=/^#track-(\d{1,2})$/;
function openDetails(n,gesture=true){
 const t=TRACKS[n-1];
 if(!t)return;
 current=t;
 $('sheet-toast').hidden=true;
 $('detail-number').textContent='TRACK '+pad(n)+' / '+TRACKS.length;
 $('detail-art').src=pad(n)+'.webp';
 $('detail-art').alt='Artwork for '+t.album;
 $('detail-title').textContent=t.title;
 $('detail-artist').textContent=t.artist;
 $('detail-album').textContent=normalize(t.album)===normalize(t.title)?'':t.album;
 $('detail-duration').textContent=t.duration;
 $('detail-explicit').textContent=t.explicit?'Explicit':'';
 $('detail-spotify').href='https://open.spotify.com/search/'+encodeURIComponent(t.title+' '+t.artist);
 showNote(n);showFact(n);updateActions();
 if(onlyNotes&&loveNotes[n])$('love-note').open=true;
 if(!sheet.open){
   searchBox.blur();sheet.showModal();
   if(gesture)sheet.dispatchEvent(new Event('coveropen'));
 }
 if(songHash.test(location.hash))history.replaceState(history.state,'','#track-'+pad(n));
 sheet.scrollTop=0;
}
for(const [i,row] of rows.entries()){
 const t=TRACKS[i],main=row.querySelector('.track-main'),heart=catalogue[i].button;
 main.setAttribute('aria-label',pad(t.n)+'. '+t.title+' by '+t.artist+(t.explicit?', explicit':'')+(loveNotes[t.n]?', with a note for you':''));
 main.setAttribute('aria-haspopup','dialog');
 main.onclick=()=>openDetails(t.n);
 heart.onclick=()=>toggle(t.n,heart.querySelector('svg'));
}
$('detail-save').onclick=()=>{if(current)toggle(current.n,$('detail-save').querySelector('svg'))};
sheet.addEventListener('close',()=>{
 current=null;
 if(songHash.test(location.hash))history.replaceState(history.state,'',location.pathname+location.search);
});
for(const d of document.querySelectorAll('dialog')){
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
}
function step(dir){
 if(!current||$('nextTrack').disabled)return;
 let idx=visible.indexOf(current.n);
 if(idx<0)idx=dir>0?-1:0;
 openDetails(visible[(idx+dir+visible.length)%visible.length]);
 animate($('song-content'),[{transform:'translateX('+dir*28+'px)',opacity:.3},{transform:'none',opacity:1}],245);
}
$('prevTrack').onclick=()=>step(-1);$('nextTrack').onclick=()=>step(1);
sheet.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
});
let drag,closing=false;
function resetSheet(){
 drag=null;closing=false;sheet.style.translate='';sheet.style.transition='';
}
sheet.addEventListener('close',resetSheet);
sheet.addEventListener('touchstart',e=>{
 if(closing)return;
 resetSheet();
 if(e.touches.length!==1||e.target===sheet)return;
 const t=e.touches[0];
 drag={x:t.clientX,y:t.clientY,time:e.timeStamp,top:sheet.scrollTop<=1,down:false};
},{passive:true});
sheet.addEventListener('touchmove',e=>{
 if(!drag||e.touches.length!==1)return;
 const x=Math.abs(e.touches[0].clientX-drag.x),y=e.touches[0].clientY-drag.y;
 if(!drag.down&&drag.top&&sheet.scrollTop<=1&&y>Math.max(3,x*1.15))drag.down=true;
 if(!drag.down)return;
 if(e.cancelable)e.preventDefault();
 sheet.style.translate='0 '+Math.max(0,y)+'px';
},{passive:false});
sheet.addEventListener('touchcancel',()=>{if(!closing)resetSheet()});
sheet.addEventListener('touchend',e=>{
 if(!drag)return;
 const dx=e.changedTouches[0].clientX-drag.x,dy=e.changedTouches[0].clientY-drag.y;
 const {down,time,top}=drag;drag=null;
 if(!down&&Math.abs(dx)>48&&Math.abs(dx)>1.5*Math.abs(dy)){step(dx<0?1:-1);return}
 const dismiss=top&&dy>Math.abs(dx)&& (dy>64||(dy>28&&dy/Math.max(1,e.timeStamp-time)>.45));
 if(!down&&!dismiss)return;
 sheet.style.transition=moving()?'translate 190ms ease-out':'none';
 sheet.style.translate=dismiss?'0 105dvh':'0 0px';
 if(dismiss){
   closing=true;
   const finish=()=>{if(closing&&sheet.open)sheet.close()};
   if(moving())setTimeout(finish,195);else finish();
 }
},{passive:true});

$('randomTrack').onclick=()=>{
 if(!visible.length)return;
 if(!shuffle.length){
   shuffle=visible.slice();
   for(let i=shuffle.length-1;i>0;i--){
     const j=Math.floor(Math.random()*(i+1));[shuffle[i],shuffle[j]]=[shuffle[j],shuffle[i]];
   }
   const last=shuffle.length-1;
   if(last>0&&shuffle[last]===lastPick)[shuffle[last],shuffle[0]]=[shuffle[0],shuffle[last]];
 }
 lastPick=shuffle.pop();
 openDetails(lastPick);
};
refresh();

/* Optional desktop preview of the mobile layout. */
if(window.self===window.top && location.hash==='#phone' && innerWidth>=760){
 const frame=document.createElement('iframe');
 frame.title='Favourite Songs — mobile preview';
 frame.style.cssText='width:390px;max-width:100%;height:min(844px,96dvh);border:0;border-radius:24px;box-shadow:0 16px 54px #65223933;background:#fff9f6';
 frame.src=location.href.split('#')[0];
 const preview=document.createElement('div');
 preview.style.cssText='position:fixed;inset:0;z-index:500;display:grid;place-items:center;background:#f8dfe4';
 const close=document.createElement('a');close.textContent='Close preview ×';close.href=frame.src;close.style.cssText='position:absolute;right:16px;top:16px;padding:12px;font-weight:700';
 preview.append(frame,close);document.body.append(preview);document.body.style.overflow='hidden';
}

;
(()=>{
const modal=$('mines'),field=$('field'),status=$('mineStatus');
const levels={easy:[6,5],medium:[8,10],hard:[10,20]},games=new Map();
const levelsBar=$('levels'),options=[...levelsBar.querySelectorAll('button')];
let level,side,mines,indices,near,cells,key;
const row=i=>Math.floor(i/side);
const colours=['','#2356a5','#14704a','#b42e51','#65369c','#92321b','#106576','#442738','#28202a'];
let hitTile=-1,last=0,bombs,seen,marks,ended,flagging,spent,start,best=0;
const time=()=>spent+(start===null?0:performance.now()-start);
const fmt=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
function pause(){spent=time();start=null}
function resume(){if(modal.open&&!document.hidden&&bombs.size&&!ended&&start===null)start=performance.now()}
function clock(){$('elapsed').textContent=fmt(time())}
let prize,expiry;
function clearPrize(){
 clearTimeout(expiry);prize?.remove();prize=null;
}
function reward(record){
 if(!field.animate||!moving())return;
 clearPrize();
 const layer=prize=document.createElement('div');
 layer.className='victory';layer.setAttribute('aria-hidden','true');
 layer.innerHTML='<div class="medal"><svg viewBox="0 0 80 64"><path fill="#ffbf46" stroke="#913750" stroke-width="2.2" stroke-linejoin="round" d="M19 49L6 13 27 25 40 5 53 25 74 13 61 49Z"/><rect x="16" y="44" width="48" height="11" rx="5" fill="#ffe69e" stroke="#913750" stroke-width="2.2"/><path fill="#ed427f" stroke="#fff" stroke-width="2" d="M40 43C19 30 33 19 40 28C47 19 61 30 40 43Z"/></svg><strong></strong><small></small></div>';
 const medal=layer.firstElementChild;
 medal.querySelector('strong').textContent=record?'New best!':'You did it!';
 medal.querySelector('small').textContent=level+' · '+fmt(spent);
 field.append(layer);
 const size=field.clientWidth;
 cells.forEach((tile,i)=>{
   const distance=Math.hypot(i%side-last%side,row(i)-row(last));
   tile.animate([{transform:'none'},{transform:'translateY(-5px) scale(1.08)',background:'#ff9fc3',offset:.45},{transform:'none'}],{duration:380,delay:100+distance*32});
 });
 layer.animate([{opacity:0},{opacity:1,offset:.21},{opacity:1,offset:.87},{opacity:0}],{duration:3950,fill:'both'});
 medal.animate([{transform:'scale(.15) rotate(-12deg)',opacity:0},{transform:'scale(1.09) rotate(3deg)',opacity:1,offset:.62},{transform:'scale(.98) rotate(-1deg)',offset:.83},{transform:'translateY(8px)'}],{duration:670,delay:420,fill:'both'});
 for(let i=0;i<48;i++){
   const p=document.createElement('i'),a=i*2.4,r=size*(.32+.24*Math.random()),x=r*Math.cos(a),y=r*Math.sin(a);
   p.textContent=['♥','✦','♪','♡'][i%4];p.style.color=['#ed3276','#e69f13','#86386d','#fe769f'][i%4];
   p.style.fontSize=(11+Math.random()*11)+'px';layer.append(p);
   const pose=(x,y,r,s)=>'translate('+x+'px,'+y+'px) rotate('+r+'deg) scale('+s+')';
   p.animate([{transform:pose(0,0,0,0),opacity:0},{transform:pose(x,y-20,i*10,1),opacity:1,offset:.32},{transform:pose(x*.86,y+size*.62,i*15,.55),opacity:0}],{duration:1550+Math.random()*700,delay:490+Math.floor(i/24)*760,fill:'both',easing:'ease-out'});
 }
 expiry=setTimeout(clearPrize,4010);
}
new MutationObserver(()=>{if(!moving())clearPrize()}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
let timer;
modal.addEventListener('close',()=>{clearPrize();pause();clearInterval(timer)});
document.addEventListener('visibilitychange',()=>document.hidden?pause():resume());
$('cover-open').addEventListener('click',()=>{modal.showModal();resume();clock();clearInterval(timer);timer=setInterval(clock,250)});
function mode(flag){flagging=flag;$('flag').setAttribute('aria-pressed',String(flag));$('dig').setAttribute('aria-pressed',String(!flag));if(!ended)status.textContent=flag?'Tap a tile to place or remove a flag.':bombs.size?'Tap to reveal. Hold or right-click to flag.':side+' × '+side+' · '+mines+' mines · First move is safe.'}
$('dig').onclick=()=>mode(false);$('flag').onclick=()=>mode(true);
const flagIcon=$('flag').querySelector('svg').outerHTML;
// A hold toggles a flag without switching modes. Scrolling or lifting early cancels it.
let press,heldCell=null;
function clearHold(){
 if(press)clearTimeout(press.timer);
 press=null;
}
field.addEventListener('pointerdown',e=>{
 clearHold();heldCell=null;
 if(e.pointerType==='mouse'||!e.isPrimary||e.button!==0||ended)return;
 const cell=e.target.closest('button'),i=cells.indexOf(cell);
 if(i<0||seen.has(i))return;
 press={x:e.clientX,y:e.clientY,timer:setTimeout(()=>{
   if(!modal.open||ended||cells[i]!==cell)return;
   heldCell=cell;act(i,true);
 },420)};
});
field.addEventListener('pointermove',e=>{
 if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>10)clearHold();
});
for(const type of ['pointercancel','pointerup','lostpointercapture'])field.addEventListener(type,clearHold);
modal.addEventListener('close',clearHold);
document.addEventListener('visibilitychange',clearHold);
function buildCells(){return indices.map(i=>{
 const b=document.createElement('button');b.type='button';
 b.onclick=e=>{if(e.detail&&heldCell===b){heldCell=null;return}act(i,flagging)};
 b.oncontextmenu=e=>{e.preventDefault();if(!press&&heldCell!==b&&e.pointerType!=='touch')act(i,true)};
 b.onkeydown=e=>{if(e.key.toLowerCase()==='f'){e.preventDefault();act(i,true);return}
 const d={ArrowUp:-side,ArrowDown:side,ArrowLeft:-1,ArrowRight:1}[e.key];
 if(d&&near[i].includes(i+d)){e.preventDefault();cells[i+d].focus()}};
 field.append(b);return b
})}
const count=i=>near[i].reduce((n,j)=>n+Number(bombs.has(j)),0);
function draw(hit=-1){
 hitTile=hit;
 status.classList.toggle('finish',ended);
 $('dig').disabled=$('flag').disabled=ended;
 if(hit>=0)animate(field,[{translate:'0px'},{translate:'-4px'},{translate:'4px'},{translate:'-2px'},{translate:'0px'}],270);
 else if(ended)animate(field,[{scale:1},{scale:1.025},{scale:1}],460);

 field.classList.toggle('won',ended&&hit<0);
 $('remaining').textContent=String(mines-marks.size);
 $('record').textContent=best?fmt(best):'–:––';
 clock();
 cells.forEach((b,i)=>{
 let cls='',label='covered',html='',colour='';
 if(ended&&hit>=0&&bombs.has(i)){cls=i===hit?'hit':'mine';html='✹';label='mine'}
 else if(ended&&hit<0&&bombs.has(i)){cls='marked';html='♥';label='mine found'}
 else if(marks.has(i)){cls='marked';html=ended&&hit>=0?'×':flagIcon;label=html==='×'?'incorrect flag':'flagged'}
 else if(seen.has(i)){const n=count(i);cls='open';html=n?String(n):'';colour=colours[n];label=n?n+' adjacent mines':'clear'}
 if(b.className!==cls||b.dataset.label!==label){if(b.animate&&moving()&&cls){
 const delay=cls==='open'||cls==='mine'?Math.hypot(i%side-last%side,row(i)-row(last))*25:0;
 b.animate(cls==='marked'?[{transform:'scale(.8) rotate(-8deg)'},{transform:'scale(1.09)'},{transform:'none'}]:[{transform:'scale(.88)',opacity:.48},{transform:'scale(1.025)',opacity:1},{transform:'none'}],{duration:240,delay,fill:'backwards',easing:'cubic-bezier(.2,.75,.3,1)'});
 }
 b.className=cls;b.dataset.label=label;b.style.color=colour;b.innerHTML=html;b.setAttribute('aria-label','Row '+(1+row(i))+', column '+(i%side+1)+', '+label)}
 })
}
function reset(){
 clearPrize();if(modal.open){cells.forEach(b=>b.getAnimations?.().forEach(a=>a.cancel()));animate(field,[{opacity:.5,scale:.97},{opacity:1,scale:1}],260)}
 bombs=new Set();seen=new Set();marks=new Set();ended=false;spent=0;start=null;mode(false);draw()}
function act(i,flag){last=i;
 if(ended||seen.has(i))return;
 if(flag){
 if(marks.has(i))marks.delete(i);
 else if(marks.size<mines)marks.add(i);
 else{status.textContent='Remove a flag before placing another.';return}
 mode(flagging);draw();return
 }
 if(marks.has(i)){status.textContent='Use Flag to remove this marker first.';return}
 if(!bombs.size){
 const pool=indices.filter(j=>j!==i&&!near[i].includes(j));
 while(bombs.size<mines)bombs.add(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
 resume()
 }
 if(bombs.has(i)){ended=true;pause();status.textContent='You hit a mine. Tap Restart to try again.';draw(i);return}
 const queue=[i];
 while(queue.length){const j=queue.pop();if(seen.has(j)||marks.has(j))continue;seen.add(j);if(!count(j))queue.push(...near[j])}
 if(seen.size===indices.length-mines){ended=true;pause();marks=new Set(bombs);
 const record=!best||spent<best;
 if(record){best=spent;try{localStorage.setItem(key,String(best))}catch{}}
 status.textContent=(record?'New best! ':'')+'You cleared all '+seen.size+' safe tiles ♡'
 draw();reward(record);return
 }else mode(false);
 draw()
}
function selectLevel(name){
 if(name===level||!Object.hasOwn(levels,name))return;
 clearPrize();if(level){
   pause();
   games.set(level,{bombs,seen,marks,ended,flagging,spent,last,hitTile,message:status.textContent});
 }
 level=name;
 [side,mines]=levels[name];
 key='arq-mine-best-'+side+'x'+side+'-'+mines+'-v1';
 best=0;
 try{best=Number(localStorage.getItem(key))||0;localStorage.setItem('arq-mine-level',name)}catch{}
 for(const option of options)option.setAttribute('aria-pressed',String(option.dataset.level===name));
 indices=Array.from({length:side*side},(_,i)=>i);
 near=indices.map(i=>indices.filter(j=>i!==j&&Math.abs(i%side-j%side)<=1&&Math.abs(row(i)-row(j))<=1));
 field.style.setProperty('--side',side);
 field.dataset.level=name;
 field.setAttribute('aria-label',side+' by '+side+' minefield, '+mines+' mines');
 field.replaceChildren();
 cells=buildCells();
 const game=games.get(name);
 if(!game){reset();return}
 ({bombs,seen,marks,ended,flagging,spent,last,hitTile}=game);
 mode(flagging);status.textContent=game.message;draw(hitTile);resume()
}
for(const option of options)option.onclick=()=>selectLevel(option.dataset.level);
let initial='medium';
try{const stored=localStorage.getItem('arq-mine-level');if(Object.hasOwn(levels,stored))initial=stored}catch{}
$('restart').onclick=reset;selectLevel(initial)
})();

;

(()=>{
 if(self===top&&location.hash==='#phone'&&innerWidth>=760)return;
 const greeting=document.createElement('aside');
 greeting.id='rafi-hello';
 greeting.hidden=true;
 greeting.setAttribute('aria-label','A message from Rafi');
 greeting.innerHTML=`<img src="rafi.webp" alt="Red panda peeking in from the left"><div role="status"><button type="button" aria-label="Close greeting">×</button><strong>Hello Aarya, this is Rafi!</strong>I love you soo infinitely muuch, forever, and I’m sooo grateful to have you in my life. You’re perfect. <em>Muuuahh ♡</em></div>`;
 document.body.append(greeting);
 const replay=document.querySelector('button.dedication'),close=greeting.querySelector('button');
 let timer,exit,settle,anchor,auto=true;
 function hide(){
   auto=false;clearTimeout(timer);
   if(greeting.hidden)return;
   if(greeting.contains(document.activeElement))replay.focus({preventScroll:true});
   greeting.classList.remove('arrived');
   clearTimeout(exit);exit=setTimeout(()=>greeting.hidden=true,350);
 }
 function show(){
   clearTimeout(timer);clearTimeout(exit);clearTimeout(settle);auto=false;
   anchor=scrollY;
   greeting.hidden=false;
   void greeting.offsetWidth;
   greeting.classList.add('arrived');
   timer=setTimeout(()=>{if(!greeting.contains(document.activeElement))hide()},10500);
 }
 document.querySelector('.jump').addEventListener('click',hide);
 replay.onclick=()=>greeting.classList.contains('arrived')?hide():show();
 close.onclick=hide;
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!greeting.hidden)hide()});
 document.addEventListener('click',e=>{if(!greeting.hidden&&!replay.contains(e.target)&&!greeting.contains(e.target))hide()});
 // Let the first swipe settle before revealing the greeting.
 addEventListener('scroll',()=>{
   if(!auto){
     if(greeting.classList.contains('arrived')&&Math.abs(scrollY-anchor)>56)hide();
     return;
   }
   clearTimeout(settle);
   if(scrollY<125||location.hash==='#tracklist'||document.activeElement?.closest('.booklet'))return;
   settle=setTimeout(()=>{
     if(auto&&scrollY>=125&&!document.hidden&&!document.querySelector('dialog[open],input:focus'))show();
   },360);
 },{passive:true});
})();


;
(()=>{
 const input=$('search'),logo=$('our-logo'),card=$('our-time'),clock=$('our-clock');
 const start=Date.parse('2026-08-24T00:00:00+02:00');
 function tick(){
   const t=Math.max(0,Math.floor((Date.now()-start)/1000));
   const digits=[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60];
   digits.forEach((v,i)=>clock.children[i].firstElementChild.textContent=String(v).padStart(2,'0'));
 }
 let interval;
 function timeAt(search,open){
   clearInterval(interval);
   if(search)document.querySelector('.list-heading').after(card);
   else logo.after(card);
   card.hidden=!open;logo.setAttribute('aria-expanded',String(open&&!search));
   if(open){tick();interval=setInterval(tick,1000)}
 }
 let secret=false;
 function syncSecret(){
   const on=input.value.trim().toLowerCase()==='rafi';
   if(on===secret)return;
   secret=on;timeAt(on,on);
   if(on){
     input.blur();requestAnimationFrame(()=>{if(secret)card.scrollIntoView({block:'nearest'})});
     if(moving())burst(0,0,true);
   }
 }
 logo.onclick=()=>{
   if(secret){input.value='';refresh();syncSecret();timeAt(false,true)}
   else timeAt(false,card.hidden);
 };
 input.addEventListener('input',syncSecret);
 for(const id of ['clear','reset'])$(id).addEventListener('click',syncSecret);
 const bits=new Set();
 function burst(x,y,rain=false){
   if(!moving()||!Element.prototype.animate)return;
   const host=document.querySelector('dialog[open]')||document.body;
   for(let i=0;i<(rain?86:3)&&bits.size<115;i++){
     const el=document.createElement('span'),r=Math.random;
     el.className='love-bit';el.setAttribute('aria-hidden','true');el.textContent=i%4?'♥':'♡';
     el.style.color=['#f05586','#cb245a','#ff8bb7','#ed4778'][i%4];
     el.style.fontSize=(rain?14+r()*27:10+r()*8)+'px';
     const a=rain?r()*innerWidth:x-6,b=rain?-45:y-6,dx=rain?r()*90-45:(i-1)*25+r()*10-5;
     const dy=rain?innerHeight+100:-45-r()*30;
     const pose=(u,v,d)=>'translate3d('+u+'px,'+v+'px,0) rotate('+d+'deg)';
     host.append(el);bits.add(el);
     const anim=el.animate([{transform:pose(a,b,0),opacity:0},{opacity:1,offset:.13},{opacity:1,offset:.66},{transform:pose(a+dx,b+dy,dx*2),opacity:0}],{duration:rain?2100+r()*1800:650+r()*200,delay:rain?r()*1450:0,fill:'both',easing:rain?'linear':'ease-out'});
     anim.oncancel=anim.onfinish=()=>{bits.delete(el);el.remove()};
   }
 }
 document.addEventListener('click',e=>{
   if(e.detail&&e.target instanceof Element&&!e.target.closest('input,textarea,#pixel-life-character,#mines'))burst(e.clientX,e.clientY)
 },true);
 const disc=stage.querySelector('.disc');
 function foil(deg){if(moving())disc.style.setProperty('--foil',deg+'deg')}
 stage.addEventListener('pointermove',e=>{
   const box=stage.getBoundingClientRect();
   foil((e.clientX-box.left)/box.width*95+(e.clientY-box.top)/box.height*35)
 },{passive:true});
 window.addEventListener('scroll',()=>{if(scrollY<innerHeight)foil(12+scrollY*.17)},{passive:true});
 if(window.DeviceOrientationEvent&&!DeviceOrientationEvent.requestPermission){
   window.addEventListener('deviceorientation',e=>{
     if(e.gamma!=null&&!stage.closest('.offscreen'))foil(12+Math.max(-35,Math.min(35,e.gamma))*1.5)
   },{passive:true});
 }
})();

;
(()=>{
 const search=$('search');
 let previous='',scene,expiry;
 function clearScene(){
   clearTimeout(expiry);scene?.remove();scene=null
 }
 function check(){
   const value=search.value.trim().toLowerCase();
   if(value===previous)return;
   previous=value;clearScene();
   if(value==='forever'){
     const sky=scene=document.createElement('div');
     sky.className='secret-stage infinite';sky.setAttribute('aria-hidden','true');
     document.body.append(sky);
     for(let j=0;j<52;j++){
       const a=j*Math.PI/26,h=document.createElement('i');
       h.textContent='♥';h.style.color=['#f05989','#ff91ae','#cc3465'][j%3];
       const pos='translate('+38*Math.sin(a)+'cqw,'+16*Math.sin(a*2)+'cqw)';
       h.style.transform=pos;sky.append(h);
       if(moving())h.animate([{transform:'translateY(18cqw) scale(0)',opacity:0},{transform:pos+' scale(1.25)',opacity:1,offset:.36},{transform:pos,offset:.54},{transform:pos+' scale(.75)',opacity:.8,offset:.85},{transform:pos+' translateY(-6cqw)',opacity:0}],{delay:j*20,duration:3100,fill:'both'});
     }
     expiry=setTimeout(clearScene,4200);return
   }
   if(value!=='aarya'&&value!=='67')return;
   const love=value==='aarya',layer=scene=document.createElement('div');
   layer.className='secret-stage';
   layer.setAttribute('aria-hidden','true');
   layer.innerHTML=love?'<div class="secret-name">Aarya</div>':'<div class="six-seven"><span>6<i>🫴</i></span><span>7<i>🫴</i></span></div>';
   document.body.append(layer);
   const run=moving()&&typeof layer.animate==='function';
   expiry=setTimeout(clearScene,run?3400:1800);
   if(!run)return;
   layer.animate([{opacity:0},{opacity:1,offset:.09},{opacity:1,offset:.79},{opacity:0}],{duration:3350,fill:'both'});
   if(!love){
     [...layer.firstElementChild.children].forEach((digit,i)=>{
       const dir=i?1:-1;
       const wave=[0,1,-1,1,-1,1,-1,0].map((v,j)=>({
         transform:'translateY('+v*dir*24+'px) rotate('+v*dir*9+'deg) scale('+(j===0?.3:1-v*dir*.08)+')',
         easing:'ease-in-out'
       }));
       digit.animate(wave,{duration:2500,fill:'both'})
     });
     return
   }
   const name=layer.firstElementChild;
   name.animate([{transform:'scale(.2) rotate(-15deg)',opacity:0},{transform:'scale(1.12) rotate(-3deg)',opacity:1,offset:.67},{transform:'scale(1) rotate(-6deg)',opacity:1}],{duration:720,delay:590,fill:'both'});
   const star=document.createElement('b');star.textContent='✦';layer.append(star);
   const trail=[];
   for(let i=0;i<=36;i++){
     const t=i/36,x=(t-.5)*112,y=12-35*Math.sin(Math.PI*t)-19*t;
     const transform='translate('+x+'cqw,'+y+'cqw) rotate('+t*360+'deg)';
     trail.push({transform,opacity:Math.min(1,t*8,(1-t)*8)});
     const heart=document.createElement('i');
     heart.textContent=i%3?'♥':'✧';heart.style.color=['#ffe7af','#ff86b1','#fff6fa'][i%3];
     layer.append(heart);
     const start='translate('+x+'cqw,'+y+'cqw)';
     heart.animate([{transform:start+' scale(.1)',opacity:0},{transform:start+' scale(1)',opacity:1,offset:.16},{transform:'translate('+(x+8*Math.sin(i))+'cqw,'+(y+48+i%5*5)+'cqw) rotate('+(i%2?40:-40)+'deg)',opacity:0}],{duration:1820,delay:1150*t,fill:'both'})
   }
   star.animate(trail,{duration:1150,fill:'both'});
 }
 search.addEventListener('input',check);
 for(const id of ['clear','reset'])$(id).addEventListener('click',check);
 new MutationObserver(()=>{if(!moving())clearScene()}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
})();

;
(()=>{
 const hero=document.querySelector('.hero'),ded=hero.querySelector('.dedication');
 function layer(){
   const el=document.createElement('div');el.className='arq-magic';document.body.append(el);return el
 }
 function party(el,birthday){
   if(!moving())return;
   for(let j=0;j<160;j++){
     const p=document.createElement('i'),a=Math.random()*6.283,r=12+Math.random()*53;
     p.setAttribute('aria-hidden','true');p.textContent=birthday?'': '♥';
     const color=['#fb7ca1','#cd2657','#ffbbce','#ce8de3','#fe568b'][j%5];
     p.style.cssText=birthday?'background:'+color+';width:7px;height:12px;left:'+Math.random()*100+'%;top:-4%':'font-size:'+(10+Math.random()*17)+'px;color:'+color;
     el.prepend(p);
     const travel=birthday?'translate('+Math.sin(a)*14+'vw,114dvh)':'translate('+r*Math.cos(a)+'vmin,'+r*Math.sin(a)+'vmin)';
     p.animate([{transform:'scale(.3)'},{opacity:1,offset:.65},{transform:travel+' rotate('+Math.round(540*Math.sin(a))+'deg)',opacity:0}],{easing:birthday?'linear':'ease-out',duration:birthday?2200+r*26:900+r*13,delay:Math.random()*(birthday?850:210),fill:'both'})
   }
 }
 // Coordinates for the heart are in a 300 x 300 square, with the centre at (0,0).
 function paintLove(c,w,h,cy,size,t,motion){
   const {sin,cos,PI,min,max,pow}=Math,clamp=x=>max(0,min(1,x));
   const progress=clamp(t/1700),over=clamp((t-1910)/700),end=t-2850;
   const clock=motion?t*.001:0;
   c.clearRect(0,0,w,h);c.save();c.translate(w/2,cy);
   const heart=new Path2D('M0 -76 C-49 -139 -140 -117 -140 -40 C-140 21 -66 78 -13 116 Q0 126 13 116 C66 78 140 21 140 -40 C140 -117 49 -139 0 -76 Z');
   const star=new Path2D('M0 -1 Q.1 -.1 .82 0 Q.1 .1 0 1 Q-.1 .1 -.82 0 Q-.1 -.1 0 -1Z');
   const palette=['#f43d7f','#ffabc6','#fff8ee','#ef70b1','#d82c67'];
   if(end>=0&&motion){
     for(let j=0;j<190;j++){
       const u=clamp((end-j%11*15)/(1080+37*(j%23)));
       if(u===0||u===1)continue;
       const a=j*2.39996,r=(size*.37+min(w,h)*(.12+.52*((j*31)%83)/83))*(1-pow(1-u,3)),k=3+j%10;
       c.save();c.globalAlpha=clamp((1-u)*2.2);c.translate(r*cos(a),r*sin(a)+u*u*110);c.rotate(sin(j)*u*3);
       if(j%4){c.scale(k/140,k/140);c.fillStyle=palette[j%5];c.fill(heart)}
       else{c.scale(k,k);c.fillStyle='#fffdf3';c.fill(star)}
       c.restore()
     }
   }
   const beat=sin(clock*4.7)**12*.024+sin(clock*4.7-.77)**16*.014;
   const pop=motion&&end>=0?.18*sin(end/95)*Math.exp(-end/370):0;
   const zoom=size/300*(.94+.06*progress+.06*over+beat+pop);
   c.scale(zoom,zoom);
   for(let j=0;j<8;j++){
     const a=j*PI/4+.24,k=(j%2?7:11)*(1+.34*cos(clock*3+j));
     c.save();c.translate(cos(a)*164,sin(a)*134-7);c.scale(k,k);c.fillStyle=j%2?'#ff85b4':'#fffdfa';c.fill(star);c.restore()
   }
   function gradient(...colors){
     const g=c.createLinearGradient(0,-120,0,120);
     colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g
   }
   c.save();c.shadowColor='#ab18496b';c.shadowBlur=size*.095;c.shadowOffsetY=size*.047;
   c.fillStyle=gradient('#fffafa','#ffe1ea','#feb4cd');c.fill(heart);c.restore();
   c.save();c.clip(heart);
   const y=125-248*progress;
   for(let j=0;j<2;j++){
     c.beginPath();c.moveTo(-150,150);
     for(let x=-150;x<=150;x+=3)c.lineTo(x,y-6+j*7+6*sin(x/27+clock*(j?4:-3))+3*cos(x/16-clock*2));
     c.lineTo(150,150);c.closePath();c.fillStyle=j?gradient('#ff89b7','#fc4684','#c71559'):'#ff9cc7';c.fill()
   }
   c.lineWidth=22;c.strokeStyle='#ab10471c';c.stroke(heart);
   c.lineWidth=10;c.strokeStyle='#ffffff75';c.stroke(heart);
   c.strokeStyle='#ffffffcd';c.lineWidth=9;c.lineCap='round';
   c.stroke(new Path2D('M-116 -58 Q-104 -92 -66 -91 M88 -84 Q98 -80 104 -73'));
   c.fillStyle='white';c.beginPath();c.arc(-120,-40,4,0,PI*2);c.fill();
   c.restore();
   c.lineWidth=4;c.strokeStyle='#fff9fc';c.stroke(heart);
   if(end<0){
     const n=t<1700?Math.floor(progress*100):Math.round(100+899*over**2);
     c.font='900 49px system-ui,sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=7;
     c.strokeStyle='#9d194a';c.strokeText(n+'%',0,7,188);c.fillStyle='#fffaf8';c.fillText(n+'%',0,7,188)
   }else{
     c.lineCap='round';c.lineWidth=14;c.strokeStyle='#fff9fc';c.beginPath();
     const steps=motion?Math.round(160*clamp(end/440)):160;
     for(let i=0;i<=steps;i++){const a=i*PI/80;c.lineTo(68*sin(a),-10+30*sin(2*a))}
     c.stroke()
   }
   c.restore()
 }
 let meter,frame,timer,suppress=false,locked=false,active=false;
 function cancel(fade=false){
   clearTimeout(timer);cancelAnimationFrame(frame);active=false;
   const old=meter;meter=null;
   if(!old)return;
   if(fade&&moving()){
     old.animate([{opacity:1},{opacity:0}],{duration:230,fill:'both'});
     setTimeout(()=>old.remove(),240)
   }else old.remove()
 }
 function begin(y){
   cancel();suppress=locked=false;active=true;
   timer=setTimeout(()=>{
     suppress=true;meter=document.createElement('div');meter.className='love-screen';
     meter.innerHTML='<canvas aria-hidden="true"></canvas><div class="love-caption" role="status"><small>✦ Love Meter ✦</small>Keep holding ♡</div>';
     document.body.append(meter);
     const canvas=meter.querySelector('canvas'),caption=meter.querySelector('.love-caption'),ctx=canvas.getContext('2d');
     const w=meter.clientWidth,h=meter.clientHeight,dpr=Math.min(2,window.devicePixelRatio||1);
     const size=Math.min(284,w*.64,h*.43),cy=Math.max(size*.53,Math.min(h-size*.55-83,y<h*.5?Math.max(h*.49,y+size*.5+42):Math.min(h*.43,y-size*.55-92)));
     canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);
     meter.style.setProperty('--focus',cy+'px');caption.style.top=cy+size*.54+'px';
     const start=performance.now();let finish=false;
     if(moving())meter.animate([{opacity:0},{opacity:1}],180);
     function tick(now){
       const t=Math.max(0,now-start);
       if(!locked&&t>=1700){locked=true;caption.innerHTML='<small>✦ Love Meter ✦</small>Wait a second…'}
       if(!finish&&t>=2850){
         finish=true;caption.innerHTML='<small>Rafi ♡ Aarya</small>Oops, my love for you<br>broke the limit.';
         if(moving())caption.animate([{opacity:0,translate:'0 10px'},{opacity:1,translate:'0 0'}],350);
         timer=setTimeout(()=>cancel(true),3350)
       }
       paintLove(ctx,w,h,cy,size,t,moving());
       if(t<4900&&(!finish||moving()))frame=requestAnimationFrame(tick)
     }
     tick(start)
   },240)
 }
 function release(){if(active&&!locked)cancel(true)}
 ded.addEventListener('pointerdown',e=>{if(e.isPrimary&&e.button===0){ded.setPointerCapture(e.pointerId);begin(e.clientY)}});
 for(const type of ['pointerup','pointercancel','lostpointercapture','blur'])ded.addEventListener(type,release);
 ded.addEventListener('contextmenu',e=>e.preventDefault());
 ded.addEventListener('keydown',e=>{if(e.key===' '&&!e.repeat)begin(ded.getBoundingClientRect().top);if(e.key==='Enter')suppress=false});
 ded.addEventListener('keyup',e=>{if(e.key===' ')release()});
 ded.addEventListener('click',e=>{if(suppress){e.preventDefault();e.stopImmediatePropagation();suppress=false}},true);
 window.addEventListener('blur',release);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')cancel(true)});
 let meteor,next;
 function shoot(){
   if(!moving()||document.hidden||!document.documentElement.classList.contains('night')||hero.classList.contains('offscreen'))return;
   const b=meteor=document.createElement('button');b.type='button';b.className='meteor';b.textContent='✦';b.setAttribute('aria-label','Catch a shooting star');hero.append(b);
   const w=hero.clientWidth;
   const fly=b.animate([{transform:'translate(-42px,0)',opacity:0},{opacity:1,offset:.17},{opacity:1,offset:.8},{transform:'translate('+w+'px,'+Math.min(w*.34,180)+'px)',opacity:0}],{duration:3350,fill:'both'});
   const finish=()=>{b.remove();if(meteor===b)meteor=null};
   fly.onfinish=finish;
   b.onclick=()=>{fly.pause();b.classList.add('caught');b.textContent='♥';b.style.color='#ff8dba';b.style.pointerEvents='none';b.animate([{scale:1},{scale:1.8},{scale:1,opacity:0}],850);setTimeout(finish,860)}
   next=setTimeout(shoot,10500+Math.random()*6000)
 }
 function reset(){clearTimeout(next);meteor?.remove();meteor=null;next=setTimeout(shoot,850)}
 const watch=new MutationObserver(reset);
 for(const el of [document.documentElement,hero])watch.observe(el,{attributes:true,attributeFilter:['class']});
 reset();
 let celebrated;
 function celebrate(){
   const d=new Date();
   if(document.hidden||d.getMonth()!==4||d.getDate()!==11||celebrated===d.getFullYear())return;
   celebrated=d.getFullYear();
   const el=layer();el.setAttribute('aria-hidden','true');el.innerHTML='<span style="font-size:78px;filter:drop-shadow(0 5px 8px #9a245054)">🎂</span>';
   if(moving()){
     party(el,true);
     for(let j=0;j<8;j++){
       const b=document.createElement('i');b.textContent='🎈';b.style.cssText='font-size:52px;left:'+(j*12+1)+'%;bottom:-70px;filter:hue-rotate('+(j%3*-32)+'deg)';el.append(b);
       b.animate([{transform:'none'},{transform:'translate(4vw,-58dvh) rotate(12deg)'},{transform:'translate(-2vw,-122dvh) rotate(-10deg)'}],{duration:3700,delay:j%3*390,fill:'both'})
     }
     el.querySelector('span').animate([{scale:0},{scale:1.15,offset:.16},{scale:1,offset:.3},{opacity:1,offset:.78},{opacity:0}],{duration:4200,fill:'both'})
   }
   setTimeout(()=>el.remove(),4600)
 }
 document.addEventListener('visibilitychange',()=>{reset();celebrate()});setInterval(celebrate,60000);celebrate();
 const dialog=$('detail'),foil=$('foil-cover');
 let base=null,fade;
 function shine(x,y){
   if(!dialog.open||!moving())return;
   clearTimeout(fade);
   for(const [key,val] of [['--fx',x],['--fy',y]])foil.style.setProperty(key,Math.min(100,Math.max(0,val))+'%');
   foil.style.setProperty('--shine','.34');fade=setTimeout(()=>foil.style.setProperty('--shine','0'),1050)
 }
 function orient(e){
   if(e.beta==null||e.gamma==null)return;
   base??=[e.gamma,e.beta];shine(50+(e.gamma-base[0])*2.5,50+(e.beta-base[1])*2.5)
 }
 const sensor=window.DeviceOrientationEvent;
 let allowed=typeof sensor?.requestPermission!=='function',requested=false;
 dialog.addEventListener('coveropen',async()=>{
   if(!moving()||allowed||requested)return;
   requested=true;
   try{allowed=await sensor.requestPermission()==='granted'}catch{return}
   if(allowed&&dialog.open)window.addEventListener('deviceorientation',orient)
 });
 foil.addEventListener('pointermove',e=>{const r=foil.getBoundingClientRect();shine((e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height)});
 new MutationObserver(()=>{
   if(!dialog.open)return;
   if(allowed)window.addEventListener('deviceorientation',orient);
   shine(0,0);requestAnimationFrame(()=>requestAnimationFrame(()=>shine(95,95)))
 }).observe($('detail-art'),{attributes:true,attributeFilter:['src']});
 dialog.addEventListener('close',()=>{base=null;window.removeEventListener('deviceorientation',orient)})
})();

;
function fromLink(){
 const n=Number(songHash.exec(location.hash)?.[1]);
 if(TRACKS[n-1]){
  if($('mines').open)$('mines').close();
  if(rows[n-1].hidden)$('reset').click();
  openDetails(n,false);
 }else if(sheet.open)sheet.close();
}
addEventListener('hashchange',fromLink);
fromLink();
