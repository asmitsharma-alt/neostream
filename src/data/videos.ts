export interface VideoEntry {
  id: string;
  type: 'file';
  title: string;
  url: string;
  color: string;
  poster: string | null;
  backdrop?: string | null;
  displayTitle?: string;
  overview?: string;
  releaseDate?: string | null;
  rating?: number | null;
  genre?: 'Anime' | 'TV Series' | 'Movies';
}

export interface SeriesEntry {
  id: string;
  type: 'folder';
  title: string;
  color: string;
  genre: 'Anime' | 'TV Series' | 'Movies';
  poster: string | null;
  backdrop?: string | null;
  displayTitle?: string;
  overview?: string;
  releaseDate?: string | null;
  rating?: number | null;
  episodes: VideoEntry[];
}

export const FLAT_VIDEOS: VideoEntry[] = [
  {
    "id": "1fYbSzvCXZLRheETi9qK4UPKxi45ozp05",
    "type": "file",
    "title": "Frankenstein.The.Reborn.Cut.2026.1080p.NF.WEB-DL.Hindi.DDP5.1.Atmos-English.DDP5.1.Atmos.HDR-DV.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1fYbSzvCXZLRheETi9qK4UPKxi45ozp05/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/7fsi4J7OFpz9PqGU9oYulVeqSNV.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7toYuoqiJ7FAYd0QEKKeMxFa6I1.jpg",
    "displayTitle": "Frankenstein: The Reborn Cut",
    "overview": "Frankenstein: The Reborn Cut is director Guillermo del Toro's extended version of his 2025 adaptation of *Frankenstein*, centered on a brilliant scientist destroyed by his own creation and on the conflict between creator and creature, father and son.",
    "releaseDate": "2026-10-27",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1lFZmwQFkbVUqI-lxoO3L-dBNjvQ5WCil",
    "type": "file",
    "title": "Khiladi.786.2012.1080p.Hindi.BluRay.5.1.ESub.x264-HDHub4u.Tv.mkv",
    "url": "https://drive.google.com/file/d/1lFZmwQFkbVUqI-lxoO3L-dBNjvQ5WCil/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/3chNHVi7j0jmUvJ1k7n2EYPfFmC.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/rhk371OPZApJHQzKfXQBs0twK61.jpg",
    "displayTitle": "Khiladi 786",
    "overview": "A father who runs a marriage bureau believes that his son is a failure in life. In order to prove him wrong, his son takes on the task of finding a match for a gangster's sister.",
    "releaseDate": "2012-12-07",
    "rating": 4.9,
    "genre": "Movies"
  },
  {
    "id": "17ppYYn_8LuFWSC_R2lv-8mQVEur64oOe",
    "type": "file",
    "title": "Dune-Part.Three.2026.720p.HDTC.Hindi-CLEAN.x264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/17ppYYn_8LuFWSC_R2lv-8mQVEur64oOe/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/d43fvHQsIMa4kpyhKXw0haEJIvI.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/i5E9H7Ik0u61ylDDTbmUpTL3Yw.jpg",
    "displayTitle": "Dune: Part Three",
    "overview": "Nearly two decades after he seized control of the Imperium, Paul Atreides is now a ruthless Emperor, and must face the consequences of his reign as old allies return, terrifying new threats emerge, and betrayal lurks in every shadow. Haunted by visions of Imperial collapse and the reappearance of his long-lost love, Paul is drawn into a sweeping conspiracy, with Chani at the heart of its unfolding mystery. As enemies close in, Paul must confront the true cost of power and the fate of those he loves the most.",
    "releaseDate": "2026-12-15",
    "rating": 7.4,
    "genre": "Movies"
  },
  {
    "id": "1huhQTCt8Vj0zAbaW4suRaKc-HtXA_Qem",
    "type": "file",
    "title": "SAMPLE-Avengers-Doomsday.2026.1080p.WEBRip.HI-TA-TE.LiNE-ENG.5.1.ESub.x264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1huhQTCt8Vj0zAbaW4suRaKc-HtXA_Qem/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "Sample-avengers-doomsday",
    "overview": "",
    "releaseDate": "2026-01-01",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1G4NUa8IvKlO0VOAqWEDWFdwW6CHEA-ls",
    "type": "file",
    "title": "Avengers-Doomsday.2026.1080p.WEBRip.HI-TA-TE.LiNE-ENG.5.1.ESub.x264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1G4NUa8IvKlO0VOAqWEDWFdwW6CHEA-ls/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "Sample-avengers-doomsday",
    "overview": "",
    "releaseDate": "2026-01-01",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1622e7hLuq2Rsr3E5wiBsYP7zShjttzB3",
    "type": "file",
    "title": "LA.BOLA.NEGRA.2026.1080p.NF.WEB-DL.Es-Es.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1622e7hLuq2Rsr3E5wiBsYP7zShjttzB3/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/jT5SR5qc9KvVg7HUEmjMWEUYMce.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/wM4LLukeBIfhjn7LcVP6VIced4p.jpg",
    "displayTitle": "LA BOLA NEGRA",
    "overview": "The intertwined lives of three men in three different eras, three lives intimately linked by sexuality and desire, pain, and legacy.",
    "releaseDate": "2026-09-25",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "1Id53Q7IJTQg3merfbyB-Yy7bOnt9NbPs",
    "type": "file",
    "title": "ENE.Repeat.2026.1080p.WEB-DL.Hindi.5.1-Telugu.5.1.ESub.x264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1Id53Q7IJTQg3merfbyB-Yy7bOnt9NbPs/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/qMBlRfQNusaUhhBAIcHmforVTW5.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/emoRIi1MdtinzkHBGxCZoQRmRh.jpg",
    "displayTitle": "ENE Repeat",
    "overview": "After their second film flops, four friends reunite to make another, but clashing egos and mounting responsibilities threaten their friendship and dreams.",
    "releaseDate": "2026-11-18",
    "rating": 7.2,
    "genre": "Movies"
  },
  {
    "id": "1pdg4Hw-BLsyLRq56ATa_JBKeQZZMFiHD",
    "type": "file",
    "title": "Scene.2026.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1pdg4Hw-BLsyLRq56ATa_JBKeQZZMFiHD/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/1vjVJKpdT6gha7cpkmDJODpk8mU.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/uCWVDfnITA1vemQ3WlPAafg4F5n.jpg",
    "displayTitle": "Scene",
    "overview": "Inbaraj, a police officer, is forced to come back from retirement when a new case resembles one he closed years ago. This time, he must solve it with a chaotic and troublesome team. As they struggle to work together and deal with the twists and turns of the case, the investigation takes them on a chaotic and unpredictable ride.",
    "releaseDate": "2026-11-05",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "15GhjTRJ-xsliddnQ78SEfPiv8ChjkFp_",
    "type": "file",
    "title": "Spider-Man.Brand.New.Day.Extended.Cut.2026.1080p.NF.WEB-DL.MULTi.DDP5.1-AAC5.1.AV1-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/15GhjTRJ-xsliddnQ78SEfPiv8ChjkFp_/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/r08LxMJCbf1SiJIWeyH9aJmdqwC.jpg",
    "displayTitle": "Spider-Man: Brand New Day",
    "overview": "Fighting crime full-time as Spider-Man in a world that doesn't remember him—and the pressure of seeing his old friends move on without him—sparks a change in Peter Parker he may not have the power to control. But that transformation might also be the only thing that can stop a shocking new threat to the city and those he loves - a powerful villain no one can even see.",
    "releaseDate": "2026-07-29",
    "rating": 8.4,
    "genre": "Movies"
  },
  {
    "id": "1QxPyBUqcjcVarhhqIrkZyP7E12bv9GEX",
    "type": "file",
    "title": "Dorothy.2026.720p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1QxPyBUqcjcVarhhqIrkZyP7E12bv9GEX/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/o3r5DmWhOKdFmeIUoRJj4CvCqOP.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9jAEEcLJNsDd6PM1dD5WFZJeunA.jpg",
    "displayTitle": "Dorothy",
    "overview": "In rural Tamil Nadu, two inseparable childhood friends navigate a world shaped by caste, violence and toxic masculinity, until a compassionate woman enters their lives and quietly challenges the social order around them.",
    "releaseDate": "2026-09-25",
    "rating": 7.9,
    "genre": "Movies"
  },
  {
    "id": "1J8sHF8zb-2voisu6zKaW0lcGhayOZHQ1",
    "type": "file",
    "title": "Digger.2026.1080p.10Bit.English.WEB-DL.5.1.HEVC.ESub.x265-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1J8sHF8zb-2voisu6zKaW0lcGhayOZHQ1/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/1ATXKrIPJyKNwnJ6lcG088Sa6zi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/pZAcSPLxpYN42kCHUD8rpyyotRC.jpg",
    "displayTitle": "Digger",
    "overview": "The most powerful man in the world embarks on a frantic mission to prove he is humanity's savior before the disaster he's unleashed destroys everything.",
    "releaseDate": "2026-09-28",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1To3q2WoI2nYDswN7wSSNtX_UFubHhru_",
    "type": "file",
    "title": "Aakasam.Lo.Oka.Tara.2026.1080p.HEVC.WEB-DL.Hindi.5.1-Telugu.5.1.ESub.x265-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1To3q2WoI2nYDswN7wSSNtX_UFubHhru_/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/tN7NLrqxwhDsAgXuJSMg3CPmtTj.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7lprnGJoCmYKaD0Bk5ujodb6YDB.jpg",
    "displayTitle": "Aakasamlo Oka Tara",
    "overview": "A girl from a remote village dreams of becoming an astronaut and wishes to defy the odds and doubts from those around her.",
    "releaseDate": "2026-11-20",
    "rating": 8.2,
    "genre": "Movies"
  },
  {
    "id": "1BW0sZHkJRm0AhZU_HUiRlbQwjgcNlnRY",
    "type": "file",
    "title": "Digger.2026.1080p.AMZN.WEB-DL.English.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1BW0sZHkJRm0AhZU_HUiRlbQwjgcNlnRY/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/1ATXKrIPJyKNwnJ6lcG088Sa6zi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/pZAcSPLxpYN42kCHUD8rpyyotRC.jpg",
    "displayTitle": "Digger",
    "overview": "The most powerful man in the world embarks on a frantic mission to prove he is humanity's savior before the disaster he's unleashed destroys everything.",
    "releaseDate": "2026-09-28",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "14nh6O8OEv_Hf8599NH3sB1S40yoQQb1f",
    "type": "file",
    "title": "Club.Kid.2026.1080p.AMZN.WEB-DL.English.DDP.5.1.x264-4kHDHub.com.mkv",
    "url": "https://drive.google.com/file/d/14nh6O8OEv_Hf8599NH3sB1S40yoQQb1f/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/o1qMU0ZB5XDX8IXJFFu3AkhOqjh.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/m5zcXuV4qR9fBgXjPndLIPOcasF.jpg",
    "displayTitle": "Club Kid",
    "overview": "A hard-partying New York City club promoter sees his whirlwind lifestyle upended by the arrival of the 10-year-old son he never knew he had.",
    "releaseDate": "2026-11-04",
    "rating": 7.6,
    "genre": "Movies"
  },
  {
    "id": "1lT7VTK6w7ZxoDfNUZfz2ACZw7dsBNMCn",
    "type": "file",
    "title": "Aakasam.Lo.Oka.Tara.2026.1080p.NF.WEB-DL.MULTi.DDP5.1.H.264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1lT7VTK6w7ZxoDfNUZfz2ACZw7dsBNMCn/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/tN7NLrqxwhDsAgXuJSMg3CPmtTj.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7lprnGJoCmYKaD0Bk5ujodb6YDB.jpg",
    "displayTitle": "Aakasamlo Oka Tara",
    "overview": "A girl from a remote village dreams of becoming an astronaut and wishes to defy the odds and doubts from those around her.",
    "releaseDate": "2026-11-20",
    "rating": 8.2,
    "genre": "Movies"
  },
  {
    "id": "1h_kCHVHVlbCpiGaHwWkGr9qMYyC14stw",
    "type": "file",
    "title": "Harry Potter S01E02 1080p AMZN WEB-DL [Hindi-Tamil-Telugu JHS AAC 2.0 + English DDPA 5.1] x264 (DEV1L-4kHdHub).mkv",
    "url": "https://drive.google.com/file/d/1h_kCHVHVlbCpiGaHwWkGr9qMYyC14stw/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/zqhAvZvEQ51ocWegraztkwAEucN.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/wqN3ZqCQfVYuLFowJ0vBFijcpQH.jpg",
    "displayTitle": "Harry Potter",
    "overview": "There is nothing special about Harry Potter - at least that's what his Aunt Petunia always says. On his 11th birthday, a letter of admittance to Hogwarts School of Witchcraft and Wizardry opens up a hidden world for Harry: one of fun, friendship and magic. But with this new adventure comes great risk as Harry is forced to face a dangerous enemy from his past.",
    "releaseDate": "2026-12-25",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1lGhLc-2ateSCHM2mRlGeSRTU58-YQ0LN",
    "type": "file",
    "title": "Harry Potter S01E01 1080p AMZN WEB-DL [Hindi-Tamil-Telugu JHS AAC 2.0 + English DDPA 5.1] x264 (DEV1L-4kHdHub).mkv",
    "url": "https://drive.google.com/file/d/1lGhLc-2ateSCHM2mRlGeSRTU58-YQ0LN/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/zqhAvZvEQ51ocWegraztkwAEucN.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/wqN3ZqCQfVYuLFowJ0vBFijcpQH.jpg",
    "displayTitle": "Harry Potter",
    "overview": "There is nothing special about Harry Potter - at least that's what his Aunt Petunia always says. On his 11th birthday, a letter of admittance to Hogwarts School of Witchcraft and Wizardry opens up a hidden world for Harry: one of fun, friendship and magic. But with this new adventure comes great risk as Harry is forced to face a dangerous enemy from his past.",
    "releaseDate": "2026-12-25",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1ak9QRrnU2spDvoDnsXorGarol5VYHa0B",
    "type": "file",
    "title": "Harry.Potter.and.the.Philosophers.Stone.S01E02.720p.WEB-DL.Hindi.2.0-English.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1ak9QRrnU2spDvoDnsXorGarol5VYHa0B/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/zqhAvZvEQ51ocWegraztkwAEucN.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/wqN3ZqCQfVYuLFowJ0vBFijcpQH.jpg",
    "displayTitle": "Harry Potter",
    "overview": "There is nothing special about Harry Potter - at least that's what his Aunt Petunia always says. On his 11th birthday, a letter of admittance to Hogwarts School of Witchcraft and Wizardry opens up a hidden world for Harry: one of fun, friendship and magic. But with this new adventure comes great risk as Harry is forced to face a dangerous enemy from his past.",
    "releaseDate": "2026-12-25",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1zWRRxTIrq1WP2-9fC9lCF7hoct35AHci",
    "type": "file",
    "title": "Harry.Potter.and.the.Philosophers.Stone.S01E01.720p.WEB-DL.Hindi.2.0-English.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1zWRRxTIrq1WP2-9fC9lCF7hoct35AHci/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/zqhAvZvEQ51ocWegraztkwAEucN.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/wqN3ZqCQfVYuLFowJ0vBFijcpQH.jpg",
    "displayTitle": "Harry Potter",
    "overview": "There is nothing special about Harry Potter - at least that's what his Aunt Petunia always says. On his 11th birthday, a letter of admittance to Hogwarts School of Witchcraft and Wizardry opens up a hidden world for Harry: one of fun, friendship and magic. But with this new adventure comes great risk as Harry is forced to face a dangerous enemy from his past.",
    "releaseDate": "2026-12-25",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1njyhCGCUnsPMCLWgOyMHbd8ljEd9s5y_",
    "type": "file",
    "title": "Ray.Gunn.2026.1080p.NF.WEB-DL.Multi.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1njyhCGCUnsPMCLWgOyMHbd8ljEd9s5y_/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/rpP29aOKpHy1FhX8OZQdUICEs2j.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/16Ofd22lSAlOxnKPffIuJiUrBm.jpg",
    "displayTitle": "Ray Gunn",
    "overview": "In Metropia, a gigantic city in an alternate future as seen from 1939, private eye Raymond Gunn is drawn into a case involving aliens, murder and a multimedia star named Venus Nova.",
    "releaseDate": "2026-12-02",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "11ev_Y7rIGP0oTekoPh-27pt1GDYhnfVI",
    "type": "file",
    "title": "Proxies.2027.2160p.NF.WEB-DL.MULTi.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/11ev_Y7rIGP0oTekoPh-27pt1GDYhnfVI/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/3WZXLIvgxsz2S9DcGEgsg4mYa5l.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/o8lwVSOsDpSrnxPi3C10lx1bPj3.jpg",
    "displayTitle": "Proxies",
    "overview": "A man walks into a police station with a confession, but soon reveals a larger scheme that sets off a twisted game connected to an impossible murder.",
    "releaseDate": "2026-12-11",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "1T2zihxrba6x-dcmDsSlV3AxwkWldFzsn",
    "type": "file",
    "title": "O.M-Operation.Mole.2026.1080p.NF.WEB-DL.Hindi-Multi.DDP5.1.ESub.x264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1T2zihxrba6x-dcmDsSlV3AxwkWldFzsn/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/gWWedXJXLrEaKCTrC4nMPPumDSb.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/j5jCctDZAN1uV0NJGnikQ9O38kr.jpg",
    "displayTitle": "O.M: Operation Mole",
    "overview": "Set across the temple corridors of Tirupati and Tiruvannamalai, an elite undercover operative infiltrates a sprawling transnational red sanders syndicate. As criminal politics escalate, a covert task force launches Operation Mole to dismantle the cartel from within.",
    "releaseDate": "2026-11-19",
    "rating": 7.4,
    "genre": "Movies"
  },
  {
    "id": "12337HW3gIFQ9yWpdig_XONpgiwQkPK2j",
    "type": "file",
    "title": "I.Play.Rocky.2026.2160p.iTunes.WEB-DL.DoVi.HDR.English.DDP.5.1.Atmos.x265-4kHDHub.com.mkv",
    "url": "https://drive.google.com/file/d/12337HW3gIFQ9yWpdig_XONpgiwQkPK2j/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/dvIH9e3WyiyRwFaZF6D8k3FBJgp.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1lnnjBCRLZzKRhQipK5zm61YkPe.jpg",
    "displayTitle": "I Play Rocky",
    "overview": "An unknown actor with an unshakable belief that he wasn't just meant to write Rocky—he was meant to be Rocky Balboa. Told \"no\" at every turn, Sylvester Stallone bets everything on himself, refusing to let anyone else play the lead against seemingly impossible odds. The result is the ultimate underdog story behind the ultimate underdog movie.",
    "releaseDate": "2026-11-06",
    "rating": 8.2,
    "genre": "Movies"
  },
  {
    "id": "1cWuxXZkNhmdEa8PHGcws1U6RMXjRPwof",
    "type": "file",
    "title": "Baththa.2026.720p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1cWuxXZkNhmdEa8PHGcws1U6RMXjRPwof/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/A1lp9gdy1kr3HtmNBUPGxSydiBJ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/5sBnZMT1aJ6cBvehKOzOOLdI6bz.jpg",
    "displayTitle": "Baththa",
    "overview": "In 1986 Madras, a timid eight-year-old boy accidentally traps a feared gangster inside a deserted school toilet. As the gangster is forced to confront hunger, loneliness and his own vulnerability, an unlikely bond begins to grow between the two.",
    "releaseDate": "2026-10-01",
    "rating": 8.3,
    "genre": "Movies"
  },
  {
    "id": "1XCjUFXD7ejVYxoMR4dl-sXgmtNVALeoI",
    "type": "file",
    "title": "Heart.of.the.Beast.2026.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.AV1-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1XCjUFXD7ejVYxoMR4dl-sXgmtNVALeoI/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/6sYemVUn79UPKz1ZsSG6kPU4RVy.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/yE766yhgg98tKwTKd8CyNvAtmn6.jpg",
    "displayTitle": "Heart of the Beast",
    "overview": "After a harrowing plane crash, Special Forces officer James Belmont and his combat dog, Odin, find themselves stranded deep in the Alaskan wilderness. Together, they are forced into a brutal fight for survival against the elements.",
    "releaseDate": "2026-09-23",
    "rating": 7.9,
    "genre": "Movies"
  },
  {
    "id": "18IkLWGDVQZ5OftxBSAnuqaMzcXc8QMJw",
    "type": "file",
    "title": "Wildwood.2026.1080p.iT.WEB-DL.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/18IkLWGDVQZ5OftxBSAnuqaMzcXc8QMJw/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/snFM00mpNAfUzUtkdEW0uDEvXA0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/cf7cL3raEGYTGa3qT8LOas7QWgN.jpg",
    "displayTitle": "Wildwood",
    "overview": "Prue and her classmate Curtis are drawn into a magical forest filled with enchanted creatures, loyal allies, and formidable adversaries as they embark on a desperate quest to rescue Prue's abducted baby brother from a murder of crows led by a mysterious woman named Alexandra.",
    "releaseDate": "2026-10-22",
    "rating": 8.2,
    "genre": "Movies"
  },
  {
    "id": "1ssoMjIsrZXwbRkRDJwFtWLdZkE7Swfrb",
    "type": "file",
    "title": "Wildwood.2026.1080p.iT.WEB-DL.DDP5.1.Atmos.DV.HDR10P.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1ssoMjIsrZXwbRkRDJwFtWLdZkE7Swfrb/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/snFM00mpNAfUzUtkdEW0uDEvXA0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/cf7cL3raEGYTGa3qT8LOas7QWgN.jpg",
    "displayTitle": "Wildwood",
    "overview": "Prue and her classmate Curtis are drawn into a magical forest filled with enchanted creatures, loyal allies, and formidable adversaries as they embark on a desperate quest to rescue Prue's abducted baby brother from a murder of crows led by a mysterious woman named Alexandra.",
    "releaseDate": "2026-10-22",
    "rating": 8.2,
    "genre": "Movies"
  },
  {
    "id": "1tzB16KpYK8l4AEo_fNpn_HPMBZC9Tj5w",
    "type": "file",
    "title": "Clayface.2026.1080p.WEB-DL.Hindi.5.1-English.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1tzB16KpYK8l4AEo_fNpn_HPMBZC9Tj5w/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/9l1NuFjel2j89hiuiJbsxfblqjy.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/egKlexikp6Gty2xgd7TacPnS3oF.jpg",
    "displayTitle": "Clayface",
    "overview": "Matt Hagen's meteoric rise from Gotham street kid to Hollywood leading man is tragically cut short when a local crime boss's actions leave him horribly disfigured. Abandoned by his team and with nothing left, Matt seeks out a cutting edge treatment that miraculously returns him to his former self… but also unexpectedly affects his grip on reality, spiraling him down a destructive path of all-consuming revenge.",
    "releaseDate": "2026-10-19",
    "rating": 7.7,
    "genre": "Movies"
  },
  {
    "id": "1lrASgVrl2Cnz88S3Wofj34hDR8UEw0d7",
    "type": "file",
    "title": "Clayface.2026.1080p.AMZN.WEB-DL.Hindi.DDP5.1.English.DDP.5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1lrASgVrl2Cnz88S3Wofj34hDR8UEw0d7/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/9l1NuFjel2j89hiuiJbsxfblqjy.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/egKlexikp6Gty2xgd7TacPnS3oF.jpg",
    "displayTitle": "Clayface",
    "overview": "Matt Hagen's meteoric rise from Gotham street kid to Hollywood leading man is tragically cut short when a local crime boss's actions leave him horribly disfigured. Abandoned by his team and with nothing left, Matt seeks out a cutting edge treatment that miraculously returns him to his former self… but also unexpectedly affects his grip on reality, spiraling him down a destructive path of all-consuming revenge.",
    "releaseDate": "2026-10-19",
    "rating": 7.7,
    "genre": "Movies"
  },
  {
    "id": "1to_XIWXcnhpfGB-Ue7vV8oR_aMc7RgA7",
    "type": "file",
    "title": "Scene.2026.720p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1to_XIWXcnhpfGB-Ue7vV8oR_aMc7RgA7/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/1vjVJKpdT6gha7cpkmDJODpk8mU.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/uCWVDfnITA1vemQ3WlPAafg4F5n.jpg",
    "displayTitle": "Scene",
    "overview": "Inbaraj, a police officer, is forced to come back from retirement when a new case resembles one he closed years ago. This time, he must solve it with a chaotic and troublesome team. As they struggle to work together and deal with the twists and turns of the case, the investigation takes them on a chaotic and unpredictable ride.",
    "releaseDate": "2026-11-05",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "10gnUCTgQ0GRACGPUxhxRVvMmS6PdZRBh",
    "type": "file",
    "title": "Scene.2026.1080p.HEVC.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x265-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/10gnUCTgQ0GRACGPUxhxRVvMmS6PdZRBh/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/1vjVJKpdT6gha7cpkmDJODpk8mU.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/uCWVDfnITA1vemQ3WlPAafg4F5n.jpg",
    "displayTitle": "Scene",
    "overview": "Inbaraj, a police officer, is forced to come back from retirement when a new case resembles one he closed years ago. This time, he must solve it with a chaotic and troublesome team. As they struggle to work together and deal with the twists and turns of the case, the investigation takes them on a chaotic and unpredictable ride.",
    "releaseDate": "2026-11-05",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "1Gr3ZaMwwkuRN8eP3RxyVeZfnxEmuOMGo",
    "type": "file",
    "title": "Scene.2026.1080p.NF.WEB-DL.Hindi-Multi.DDP5.1.ESub.x264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1Gr3ZaMwwkuRN8eP3RxyVeZfnxEmuOMGo/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/1vjVJKpdT6gha7cpkmDJODpk8mU.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/uCWVDfnITA1vemQ3WlPAafg4F5n.jpg",
    "displayTitle": "Scene",
    "overview": "Inbaraj, a police officer, is forced to come back from retirement when a new case resembles one he closed years ago. This time, he must solve it with a chaotic and troublesome team. As they struggle to work together and deal with the twists and turns of the case, the investigation takes them on a chaotic and unpredictable ride.",
    "releaseDate": "2026-11-05",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "1-r6wag6g7u4xk4ea_TasJqwmzdQlp9Vd",
    "type": "file",
    "title": "Panchayat.S05E03.1080p.AMZN.WEB-DL.Hindi.DDP5.1.H.264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1-r6wag6g7u4xk4ea_TasJqwmzdQlp9Vd/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/88SrKf1qnkhiCUp4HYkETyWPuoy.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/iZ8EtGAqKWZdRJPzWfFseNfVxjh.jpg",
    "displayTitle": "Panchayat",
    "overview": "Panchayat is a comedy-drama, which captures the journey of an engineering graduate Abhishek, who for lack of a better job option joins as secretary of a panchayat office in a remote village of Uttar Pradesh. Stuck between crazy villagers and a difficult village lifestyle Abhishek starts his job with the sole motivation of getting out of there as soon as possible, for which he even prepares for CAT.",
    "releaseDate": "2020-03-05",
    "rating": 8.2,
    "genre": "TV Series"
  },
  {
    "id": "1gBqrUGZl60IlqWtOdA_kjCA0QI-xnAAc",
    "type": "file",
    "title": "Panchayat.S05E02.1080p.AMZN.WEB-DL.Hindi.DDP5.1.H.264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1gBqrUGZl60IlqWtOdA_kjCA0QI-xnAAc/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/88SrKf1qnkhiCUp4HYkETyWPuoy.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/iZ8EtGAqKWZdRJPzWfFseNfVxjh.jpg",
    "displayTitle": "Panchayat",
    "overview": "Panchayat is a comedy-drama, which captures the journey of an engineering graduate Abhishek, who for lack of a better job option joins as secretary of a panchayat office in a remote village of Uttar Pradesh. Stuck between crazy villagers and a difficult village lifestyle Abhishek starts his job with the sole motivation of getting out of there as soon as possible, for which he even prepares for CAT.",
    "releaseDate": "2020-03-05",
    "rating": 8.2,
    "genre": "TV Series"
  },
  {
    "id": "152Q74Xkn7dnE9V7P3EV4Y9gxgVr1yOJ_",
    "type": "file",
    "title": "Panchayat.S05E01.1080p.AMZN.WEB-DL.Hindi.DDP5.1.H.264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/152Q74Xkn7dnE9V7P3EV4Y9gxgVr1yOJ_/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/88SrKf1qnkhiCUp4HYkETyWPuoy.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/iZ8EtGAqKWZdRJPzWfFseNfVxjh.jpg",
    "displayTitle": "Panchayat",
    "overview": "Panchayat is a comedy-drama, which captures the journey of an engineering graduate Abhishek, who for lack of a better job option joins as secretary of a panchayat office in a remote village of Uttar Pradesh. Stuck between crazy villagers and a difficult village lifestyle Abhishek starts his job with the sole motivation of getting out of there as soon as possible, for which he even prepares for CAT.",
    "releaseDate": "2020-03-05",
    "rating": 8.2,
    "genre": "TV Series"
  },
  {
    "id": "1xOPi70WIeKd0I8IuYTbWNT_s9EQcZK8h",
    "type": "file",
    "title": "You.Can.See.Everything.2026.1080p.AMZN.WEB-DL.English.DDP.5.1.x264-4kHDHub.com.mkv",
    "url": "https://drive.google.com/file/d/1xOPi70WIeKd0I8IuYTbWNT_s9EQcZK8h/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/1CfIdJEAm3m1bgZ0jgjmZRxiCi5.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9rPqDhrZu82mI3ckisMWIKKJod8.jpg",
    "displayTitle": "You Can See Everything",
    "overview": "Thirty-four days before she's sent to prison, notorious Silicon Valley founder Elizabeth Holmes invites a skeptical film crew to document her every move. What begins as an intimate portrait of an enigmatic felon becomes a mind-bending three-year journey into the abyss.",
    "releaseDate": "2026-10-16",
    "rating": 8.2,
    "genre": "Movies"
  },
  {
    "id": "1xMxFqncYBm4Adg8ApceMBZlvnVcyYnH1",
    "type": "file",
    "title": "Baththa.2026.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1xMxFqncYBm4Adg8ApceMBZlvnVcyYnH1/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/A1lp9gdy1kr3HtmNBUPGxSydiBJ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/5sBnZMT1aJ6cBvehKOzOOLdI6bz.jpg",
    "displayTitle": "Baththa",
    "overview": "In 1986 Madras, a timid eight-year-old boy accidentally traps a feared gangster inside a deserted school toilet. As the gangster is forced to confront hunger, loneliness and his own vulnerability, an unlikely bond begins to grow between the two.",
    "releaseDate": "2026-10-01",
    "rating": 8.3,
    "genre": "Movies"
  },
  {
    "id": "14AbOde_NGhmorgh7Nb2_XYd6IeUNSBfp",
    "type": "file",
    "title": "Last.Man.In.Tower.2026.1080p.ZEE5.WEB-DL.Hindi.DDP5.1.H.264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/14AbOde_NGhmorgh7Nb2_XYd6IeUNSBfp/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/8PHu0eeZABZCT0HrX79UoDAHivi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/A9O4E94jK0vbQne8us5OmoOnelz.jpg",
    "displayTitle": "Last Man in Tower",
    "overview": "Masterji is a retired schoolteacher whose refusal to go along with those around him places him in direct conflict with his own community. His act of quiet resistance ripples outward, throwing into relief the choices and compromises of neighbors – including Mrs. Puri – as an offer of change tests what each of them is willing to hold on to.",
    "releaseDate": "2026-09-11",
    "rating": 6.8,
    "genre": "Movies"
  },
  {
    "id": "1TO_C5-mCvGwBzWHvHu19Tk4bIZ7RFVrG",
    "type": "file",
    "title": "Vibe.2026.1080p.Hindi.DS4K.WEB-DL.5.1.ESub.x264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1TO_C5-mCvGwBzWHvHu19Tk4bIZ7RFVrG/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/y6S1EYJvM8r2kz11RmPa72XLe8S.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/40Ta26H37lc67c5HXjD8TyDo3CM.jpg",
    "displayTitle": "Vibe",
    "overview": "A clueless slacker and his by-the-book best friend -- two men who can barely manage their own lives -- find the fate of the nation in their hands when they accidentally stumble into a terrorist conspiracy.",
    "releaseDate": "2026-09-17",
    "rating": 6.6,
    "genre": "Movies"
  },
  {
    "id": "1EUk1Z2WLPC6pbRIvknkunO79AE2qKyOI",
    "type": "file",
    "title": "Indias.Got.Latent.S02E09.NF.Exclusive.Ep.1080p.NF.WEB-DL.Hindi.AAC2.0.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1EUk1Z2WLPC6pbRIvknkunO79AE2qKyOI/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/8jcdd5HqW4nhF2upVGFS0KJ6hdY.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/3qS74RxSO4K9TaxSSHPHc1vCGFW.jpg",
    "displayTitle": "India's Got Latent",
    "overview": "India's Got Latent is an Indian Hindi comedy talent show hosted by Samay Raina on YouTube. Inspired by the international Got Talent franchise and Kill Tony, it features a wide variety of acts including singing, dancing, magic, and comedy.",
    "releaseDate": "2024-06-14",
    "rating": 9,
    "genre": "TV Series"
  },
  {
    "id": "1mFRvBNRGdepi85o2TtEfF7aog1JAH43D",
    "type": "file",
    "title": "Jailer-2.2026.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1mFRvBNRGdepi85o2TtEfF7aog1JAH43D/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/upwdEyhhYZ7pT2hD535fr2MGfpx.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/uxGoKyTnXylK5M4z1hyyaWbmBV7.jpg",
    "displayTitle": "Jailer 2",
    "overview": "When a dangerous syndicate threatens his family, retired jailer Tiger Muthuvel Pandian goes undercover as a driver to battle enemies from the shadows.",
    "releaseDate": "2026-10-14",
    "rating": 7.5,
    "genre": "Movies"
  },
  {
    "id": "1cDYTAwUVgrqPyyCD24LXW1iASWICjq5b",
    "type": "file",
    "title": "Jailer-2.2026.4K-2160p.SDR.AMZN.WEB-DL.Hindi-Multi.DDP5.1.HEVC.ESub.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1cDYTAwUVgrqPyyCD24LXW1iASWICjq5b/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/upwdEyhhYZ7pT2hD535fr2MGfpx.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/uxGoKyTnXylK5M4z1hyyaWbmBV7.jpg",
    "displayTitle": "Jailer 2",
    "overview": "When a dangerous syndicate threatens his family, retired jailer Tiger Muthuvel Pandian goes undercover as a driver to battle enemies from the shadows.",
    "releaseDate": "2026-10-14",
    "rating": 7.5,
    "genre": "Movies"
  },
  {
    "id": "1o-qZd97jLkHa_SWpJ4r8UlD7fUjXla-J",
    "type": "file",
    "title": "Last.Man.In.Tower.2026.4K.2160p.SDR.ZEE5.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1o-qZd97jLkHa_SWpJ4r8UlD7fUjXla-J/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/8PHu0eeZABZCT0HrX79UoDAHivi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/A9O4E94jK0vbQne8us5OmoOnelz.jpg",
    "displayTitle": "Last Man in Tower",
    "overview": "Masterji is a retired schoolteacher whose refusal to go along with those around him places him in direct conflict with his own community. His act of quiet resistance ripples outward, throwing into relief the choices and compromises of neighbors – including Mrs. Puri – as an offer of change tests what each of them is willing to hold on to.",
    "releaseDate": "2026-09-11",
    "rating": 6.8,
    "genre": "Movies"
  },
  {
    "id": "1GIwqNG462omTjV_oCNsvY5Aixk1DoCjH",
    "type": "file",
    "title": "VisionQuest.S01E08.Forever.2160p.DSNP.WEB-DL.Multi.DDP5.1.Atmos.VP9-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1GIwqNG462omTjV_oCNsvY5Aixk1DoCjH/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/WGyAyBPncfuu8MZhLY9RtfZPM0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/v50p9hearMiu6BlYfp4O7FACmXl.jpg",
    "displayTitle": "VisionQuest",
    "overview": "With a bounty on his head, Vision must confront his nature and resist Ultron's influence to survive.",
    "releaseDate": "2026-10-13",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1NDxAZwrGzg9zTvP7so4zgQV7BZJp4Y1Q",
    "type": "file",
    "title": "The.Odyssey.2026.iMAX.2160p.UHD.BluRay.REMUX.HDR.HEVC.DTS-HD.MA.5.1-4KHDHub.com.mkv",
    "url": "https://drive.google.com/file/d/1NDxAZwrGzg9zTvP7so4zgQV7BZJp4Y1Q/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/iDiTY1wA35YWzTmXLTtqaxtN6tc.jpg",
    "displayTitle": "The Odyssey",
    "overview": "Odysseus, the legendary King of Ithaca, embarks on a long and perilous journey home following the Trojan War. Throughout his voyage, he is forced to confront the whims of gods, mythological monsters, and trials that stretch both his cunning and his humanity to the breaking point.",
    "releaseDate": "2026-07-15",
    "rating": 8,
    "genre": "Movies"
  },
  {
    "id": "1A3WtQvuQC_Y97-GcekhAoTjPbcdUQm0C",
    "type": "file",
    "title": "The.Odyssey.2026.iMAX.1080p.BluRay.REMUX.AVC.DTS-HD.MA.5.1-4KHDHub.com.mkv",
    "url": "https://drive.google.com/file/d/1A3WtQvuQC_Y97-GcekhAoTjPbcdUQm0C/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/iDiTY1wA35YWzTmXLTtqaxtN6tc.jpg",
    "displayTitle": "The Odyssey",
    "overview": "Odysseus, the legendary King of Ithaca, embarks on a long and perilous journey home following the Trojan War. Throughout his voyage, he is forced to confront the whims of gods, mythological monsters, and trials that stretch both his cunning and his humanity to the breaking point.",
    "releaseDate": "2026-07-15",
    "rating": 8,
    "genre": "Movies"
  },
  {
    "id": "1OeReta4FpalJjSSqCjkokeZ3JjxEWDtm",
    "type": "file",
    "title": "The.Odyssey.2026.1080p.iMAX.BluRay.HIN-TAM-TEL-Line-English.5.1.ESubs.x264-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1OeReta4FpalJjSSqCjkokeZ3JjxEWDtm/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/iDiTY1wA35YWzTmXLTtqaxtN6tc.jpg",
    "displayTitle": "The Odyssey",
    "overview": "Odysseus, the legendary King of Ithaca, embarks on a long and perilous journey home following the Trojan War. Throughout his voyage, he is forced to confront the whims of gods, mythological monsters, and trials that stretch both his cunning and his humanity to the breaking point.",
    "releaseDate": "2026-07-15",
    "rating": 8,
    "genre": "Movies"
  },
  {
    "id": "1rnPYegZ8xI9495td_VMSOcRcfRMvpT9q",
    "type": "file",
    "title": "Possible.Love.2026.1080p.NF.WEB-DL.Multi.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1rnPYegZ8xI9495td_VMSOcRcfRMvpT9q/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/dLz9yHeLw4x4sD0WTSNi7HuK2ke.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/k0BY5D4Ya6NHhsvNYMmaabpvUtS.jpg",
    "displayTitle": "Possible Love",
    "overview": "Documentary filmmaker Ye-ji and her wealthy husband Sang-woo cross paths with Ho-seok, a laid-off, traumatized striker, and his wife, Mi-ok. As filming pulls them together, socioeconomic imbalances and unspoken tensions put both marriages to the test.",
    "releaseDate": "2026-09-23",
    "rating": 7.4,
    "genre": "Movies"
  },
  {
    "id": "1BwqN-X_Af-z3ax6baJLS7ZgJNwuINHG6",
    "type": "file",
    "title": "Troy (2004) [Directors Cut] 1080p 10bit BluRay HEVC x265 [Hindi VCD DDP 2.0 224Kbps + English DD 5.1] ESub-(z97-4kHdHub).mkv",
    "url": "https://drive.google.com/file/d/1BwqN-X_Af-z3ax6baJLS7ZgJNwuINHG6/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/a07wLy4ONfpsjnBqMwhlWTJTcm.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/ZPcC5hJh21QiW0jmhMQhZeSoGu.jpg",
    "displayTitle": "Troy",
    "overview": "In year 1250 B.C. during the late Bronze age, two emerging nations begin to clash. Paris, the Trojan prince, convinces Helen, Queen of Sparta, to leave her husband Menelaus, and sail with him back to Troy. After Menelaus finds out that his wife was taken by the Trojans, he asks his brother Agamemnon to help him get her back. Agamemnon sees this as an opportunity for power. They set off with 1,000 ships holding 50,000 Greeks to Troy.",
    "releaseDate": "2004-05-13",
    "rating": 7.2,
    "genre": "Movies"
  },
  {
    "id": "1uFamWLXIhH6H7LOTFmjHQ0Bhks1KErwL",
    "type": "file",
    "title": "The.Furious.2026.1080p.AMZN.WEB-DL.DDP5.1.Atmos.H.265-4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1uFamWLXIhH6H7LOTFmjHQ0Bhks1KErwL/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/ivQ1Z3lI1xWvAeGDHBw3CCYZDGJ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1AVF2fAevpfi2HP6AEpptG1kg8R.jpg",
    "displayTitle": "The Furious",
    "overview": "When Wang Wei's daughter is abducted by a criminal organization and law enforcement declines to intervene due to corruption, Wei embarks on a solo mission to find her. His sole ally is Navin, a determined journalist whose wife has also mysteriously disappeared. Together, this improbable pair confronts the kidnappers in a fierce martial arts confrontation, driven by an intense desire for retribution.",
    "releaseDate": "2026-06-10",
    "rating": 8.1,
    "genre": "Movies"
  },
  {
    "id": "1g6H-tL_nTnU4hqvkhckGjB4b553ImfnY",
    "type": "file",
    "title": "House.of.the.Dragon.S03E03.1080p.AMZN.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.H.264-4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1g6H-tL_nTnU4hqvkhckGjB4b553ImfnY/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/7V0Ebks0GgpKvQ7QbLAIdX5dos4.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/577eXC8wFQT0eUrJcgznSiFPRmk.jpg",
    "displayTitle": "House of the Dragon",
    "overview": "The Targaryen dynasty is at the absolute apex of its power, with more than 15 dragons under their yoke. Most empires crumble from such heights. In the case of the Targaryens, their slow fall begins when King Viserys breaks with a century of tradition by naming his daughter Rhaenyra heir to the Iron Throne. But when Viserys later fathers a son, the court is shocked when Rhaenyra retains her status as his heir, and seeds of division sow friction across the realm.",
    "releaseDate": "2022-08-21",
    "rating": 8.4,
    "genre": "TV Series"
  },
  {
    "id": "1v_IJT-ukQG2Chq8aTJqxVpNIy6tf8530",
    "type": "file",
    "title": "Satluj.2026.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1v_IJT-ukQG2Chq8aTJqxVpNIy6tf8530/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/4hBI1IHMVgisZkiBPjIH9MgyNzK.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/lPUgBm8wwxvRA8hRmfQiHfnACTW.jpg",
    "displayTitle": "Satluj",
    "overview": "Triggered by the search for his missing aunt, human rights activist Jaswant Singh Khalra takes on a broken system in a courageous fight to uncover the conspiracy behind thousands of disappearances and extrajudicial killings during the nadir of Punjab’s period of insurgency.",
    "releaseDate": "2026-07-03",
    "rating": 8,
    "genre": "Movies"
  },
  {
    "id": "1anaLgqBgYmkDw2ss0FU0EgNVxY6Zy2lI",
    "type": "file",
    "title": "Blast.2026.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1anaLgqBgYmkDw2ss0FU0EgNVxY6Zy2lI/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/mZZBUaAXSeEeO3RovqJssBQyxfK.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/xsoKAonKy1zk5XoQoUG1dUXDCKH.jpg",
    "displayTitle": "Blast",
    "overview": "A seemingly ordinary family must unleash their hidden martial arts skills when they clash with a ruthless criminal gang tied to corruption and violence.",
    "releaseDate": "2026-05-28",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "18OtGXIM5xbFzf-uCmQTcdCp3t5E4oArT",
    "type": "file",
    "title": "Mollywood.Times.2026.1080p.DS4K.WEB-DL.Hindi.5.1-Malayam.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/18OtGXIM5xbFzf-uCmQTcdCp3t5E4oArT/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/zUBCBtMsQ8dxnhJhhng4C8U80IU.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/wQwbainQ5CtPWbnwXX144rMIS4E.jpg",
    "displayTitle": "Mollywood Times",
    "overview": "Vineeth Madhavan tries hard to become Malayalam cinema's greatest horror filmmaker, but will the toxic industry affect his dream?",
    "releaseDate": "2026-06-05",
    "rating": 6.6,
    "genre": "Movies"
  },
  {
    "id": "1bLC9JvBpQQMwKavy5YRFs-F2dj38DvKv",
    "type": "file",
    "title": "X-Men.97.S02E03.Rise.of.Apocalypse.Part.1.1080p.DSNP.WEB-DL.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1bLC9JvBpQQMwKavy5YRFs-F2dj38DvKv/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/2HKBc5UiFw8JrruHq8S1Y7TnlW0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/jIyEmnBrZtl6SEWyBoMO2hZnzMa.jpg",
    "displayTitle": "X-Men '97",
    "overview": "The X-Men, a band of mutants who use their uncanny gifts to protect a world that hates and fears them, are challenged like never before, forced to face a dangerous and unexpected new future.",
    "releaseDate": "2024-03-20",
    "rating": 8.7,
    "genre": "TV Series"
  },
  {
    "id": "1HjLnsg9WPz8iaqdug5o8z03YXXt1cGkK",
    "type": "file",
    "title": "X-Men.97.S02E03.Rise.of.Apocalypse.Part.1.1080p.DSNP.WEB-DL.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1HjLnsg9WPz8iaqdug5o8z03YXXt1cGkK/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/2HKBc5UiFw8JrruHq8S1Y7TnlW0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/jIyEmnBrZtl6SEWyBoMO2hZnzMa.jpg",
    "displayTitle": "X-Men '97",
    "overview": "The X-Men, a band of mutants who use their uncanny gifts to protect a world that hates and fears them, are challenged like never before, forced to face a dangerous and unexpected new future.",
    "releaseDate": "2024-03-20",
    "rating": 8.7,
    "genre": "TV Series"
  },
  {
    "id": "117bTsx6oNB0AC9fQeDji4q-vzUaa8m9p",
    "type": "file",
    "title": "X-Men.97.S02E02.A.Force.to.Be.Reckoned.With.1080p.DSNP.WEB-DL.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/117bTsx6oNB0AC9fQeDji4q-vzUaa8m9p/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/2HKBc5UiFw8JrruHq8S1Y7TnlW0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/jIyEmnBrZtl6SEWyBoMO2hZnzMa.jpg",
    "displayTitle": "X-Men '97",
    "overview": "The X-Men, a band of mutants who use their uncanny gifts to protect a world that hates and fears them, are challenged like never before, forced to face a dangerous and unexpected new future.",
    "releaseDate": "2024-03-20",
    "rating": 8.7,
    "genre": "TV Series"
  },
  {
    "id": "1svPOuCgORVUfGKcnyY68kn6iDIxKLzvB",
    "type": "file",
    "title": "X-Men.97.S02E01.Days.of.Past.Future.1080p.DSNP.WEB-DL.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1svPOuCgORVUfGKcnyY68kn6iDIxKLzvB/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/2HKBc5UiFw8JrruHq8S1Y7TnlW0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/jIyEmnBrZtl6SEWyBoMO2hZnzMa.jpg",
    "displayTitle": "X-Men '97",
    "overview": "The X-Men, a band of mutants who use their uncanny gifts to protect a world that hates and fears them, are challenged like never before, forced to face a dangerous and unexpected new future.",
    "releaseDate": "2024-03-20",
    "rating": 8.7,
    "genre": "TV Series"
  },
  {
    "id": "1r_A_HPa8Zokm6kO5C34bESLQsj7vMt7e",
    "type": "file",
    "title": "X-Men.97.S02E03.Rise.of.Apocalypse.Part.1.1080p.DSNP.WEB-DL.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1r_A_HPa8Zokm6kO5C34bESLQsj7vMt7e/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/2HKBc5UiFw8JrruHq8S1Y7TnlW0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/jIyEmnBrZtl6SEWyBoMO2hZnzMa.jpg",
    "displayTitle": "X-Men '97",
    "overview": "The X-Men, a band of mutants who use their uncanny gifts to protect a world that hates and fears them, are challenged like never before, forced to face a dangerous and unexpected new future.",
    "releaseDate": "2024-03-20",
    "rating": 8.7,
    "genre": "TV Series"
  },
  {
    "id": "1ksZC4BjmgWjrJFKHDyh_kOU9MmydJPjk",
    "type": "file",
    "title": "Obsession.2026.1080p.AMZN.WEB-DL.DDP5.1.H.264-KyoGo-4kHdHub.mkv",
    "url": "https://drive.google.com/file/d/1ksZC4BjmgWjrJFKHDyh_kOU9MmydJPjk/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/bRwnj8WEKBCvmfeUNOukJPwB43K.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/5lTZyuBTNOfawsfPT8Q0cIg6qAF.jpg",
    "displayTitle": "Obsession",
    "overview": "After breaking the mysterious \"One Wish Willow\" to win his crush's heart, a hopeless romantic finds himself getting exactly what he asked for but soon discovers that some desires come at a dark, sinister price.",
    "releaseDate": "2026-05-13",
    "rating": 8.1,
    "genre": "Movies"
  },
  {
    "id": "1jrVLIyL675iza7SX0QzIViiBWeyx3M8S",
    "type": "file",
    "title": "House.of.the.Dragon.S03E02.1080p.CRAV.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.H.265-4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1jrVLIyL675iza7SX0QzIViiBWeyx3M8S/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/7V0Ebks0GgpKvQ7QbLAIdX5dos4.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/577eXC8wFQT0eUrJcgznSiFPRmk.jpg",
    "displayTitle": "House of the Dragon",
    "overview": "The Targaryen dynasty is at the absolute apex of its power, with more than 15 dragons under their yoke. Most empires crumble from such heights. In the case of the Targaryens, their slow fall begins when King Viserys breaks with a century of tradition by naming his daughter Rhaenyra heir to the Iron Throne. But when Viserys later fathers a son, the court is shocked when Rhaenyra retains her status as his heir, and seeds of division sow friction across the realm.",
    "releaseDate": "2022-08-21",
    "rating": 8.4,
    "genre": "TV Series"
  },
  {
    "id": "1pFunAMu4n8hY7b0GGLLNngfJCS87yRqC",
    "type": "file",
    "title": "FROM.S04E10.If.A.Tree.Falls.In.The.Forest.2160p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1pFunAMu4n8hY7b0GGLLNngfJCS87yRqC/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/pRtJagIxpfODzzb0T0NAvZSzErC.jpg",
    "backdrop": null,
    "displayTitle": "From",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1B6XtBBdrvZQig6cUrrme7w5vqEdjfNrx",
    "type": "file",
    "title": "Widows.Bay.2026.S01E08.Your.Baggage.1080p.ATV.WEB-DL.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1B6XtBBdrvZQig6cUrrme7w5vqEdjfNrx/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/5lcxWLVAEICkFpuAiV1aMy7ZZj3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/yx0sfeYOoXol2fjT22SXo9YyviI.jpg",
    "displayTitle": "Widow's Bay",
    "overview": "The mayor of a New England town resolves to turn it into the next tourist hot spot, despite local warnings that it's cursed.",
    "releaseDate": "2026-04-28",
    "rating": 8,
    "genre": "TV Series"
  },
  {
    "id": "1n4Qii4q-lzASyFCzsnyO3BJrBwKuP00G",
    "type": "file",
    "title": "Hoppers (2026) 1080p BluRay 10bit HEVC [Hindi DDPA 5.1 + English DDP 7.1] x265 (Silence-4kHDHub).mkv",
    "url": "https://drive.google.com/file/d/1n4Qii4q-lzASyFCzsnyO3BJrBwKuP00G/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/pBDLAQTS2dvQ2lWMLX1NXXnWU0t.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/u53UYu5XG2hNgWGvs3xGhAVzypl.jpg",
    "displayTitle": "Hoppers",
    "overview": "Scientists have discovered how to 'hop' human consciousness into lifelike robotic animals, allowing people to communicate with animals as animals. Animal lover Mabel seizes an opportunity to use the technology, uncovering mysteries within the animal world beyond anything she could have imagined.",
    "releaseDate": "2026-03-04",
    "rating": 8.1,
    "genre": "Movies"
  },
  {
    "id": "150ysdPFhrVMPR48IxDszR6sOVXo55k_6",
    "type": "file",
    "title": "Iron.Lung.2026.1080p.PLAY.WEB-DL.DDP5.1.H.264-4kHDHub.com.mkv",
    "url": "https://drive.google.com/file/d/150ysdPFhrVMPR48IxDszR6sOVXo55k_6/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/sIwakdbMGS1krtgendTWpxTY9Hw.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/seuG9UslSFybML8C4enbrE6Hsyz.jpg",
    "displayTitle": "Iron Lung",
    "overview": "In a post-apocalyptic future where an event known as \"The Quiet Rapture\" caused all known stars and habitable planets in the universe to disappear, a convict is sent to search an ocean of blood discovered on a desolate moon, using a small submarine nicknamed the \"Iron Lung\".",
    "releaseDate": "2026-01-30",
    "rating": 6.7,
    "genre": "Movies"
  },
  {
    "id": "14gYVSU3Dq5ZFFHn2OAL7WD3_ae2fiGVw",
    "type": "file",
    "title": "Euphoria.S03E07.Rain.or.Shine.1080p.CRAV.WEB-DL.DD5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/14gYVSU3Dq5ZFFHn2OAL7WD3_ae2fiGVw/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/aJrG7OkoTMPWG5c8opz8a93AZPY.jpg",
    "backdrop": null,
    "displayTitle": "Euphoria",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1wV9xG4lyQY8S1G45iCCDzuIpUqTO58eW",
    "type": "file",
    "title": "FROM.S04E06.The.Heart.Is.A.Lonely.Hunter.2160p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1wV9xG4lyQY8S1G45iCCDzuIpUqTO58eW/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/pRtJagIxpfODzzb0T0NAvZSzErC.jpg",
    "backdrop": null,
    "displayTitle": "From",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1Oowz_qB_TZDYbsbPN4u3MlzrQrkRHEBM",
    "type": "file",
    "title": "FROM.S04E06.The.Heart.Is.A.Lonely.Hunter.2160p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1Oowz_qB_TZDYbsbPN4u3MlzrQrkRHEBM/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/pRtJagIxpfODzzb0T0NAvZSzErC.jpg",
    "backdrop": null,
    "displayTitle": "From",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1LHo8z2ZYBcMJcbjbAvRji9dmk5aG7a74",
    "type": "file",
    "title": "FROM.S04E06.The.Heart.Is.A.Lonely.Hunter.2160p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1LHo8z2ZYBcMJcbjbAvRji9dmk5aG7a74/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/pRtJagIxpfODzzb0T0NAvZSzErC.jpg",
    "backdrop": null,
    "displayTitle": "From",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "11MEM-2gD1TW8UZhCq_dEMmDqzay4Ohyt",
    "type": "file",
    "title": "FROM.S04E06.The.Heart.Is.A.Lonely.Hunter.1080p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/11MEM-2gD1TW8UZhCq_dEMmDqzay4Ohyt/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/pRtJagIxpfODzzb0T0NAvZSzErC.jpg",
    "backdrop": null,
    "displayTitle": "From",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1DQy8bbVGVcH98zHt3eCmzxRuU4GjP4rM",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1DQy8bbVGVcH98zHt3eCmzxRuU4GjP4rM",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1iDfcg5HeMyBou3ISalmfePqWw8ah5swv",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E22.Hostage.Crisis.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1iDfcg5HeMyBou3ISalmfePqWw8ah5swv/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1S4dEzL9DdfUWDekuTHa_Oi6pxcNu0IiD",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E21.Liberty.on.Ryloth.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1S4dEzL9DdfUWDekuTHa_Oi6pxcNu0IiD/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1XW9VZuuRtAdjeRX4HzFVmIeInU-SOtLg",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E20.Innocents.of.Ryloth.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1XW9VZuuRtAdjeRX4HzFVmIeInU-SOtLg/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1Q3YiBix_bzQhCyL72ggINozri4eVk5ul",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E19.Storm.Over.Ryloth.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1Q3YiBix_bzQhCyL72ggINozri4eVk5ul/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1qJ2dv1zp2OogFchDANK3N1KmP6_2FmJz",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E18.Mystery.of.the.Thousand.Moons.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1qJ2dv1zp2OogFchDANK3N1KmP6_2FmJz/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1hhQQDitDmNN13E_R9iVMVWaWmaDy3CWH",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E17.Blue.Shadow.Virus.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1hhQQDitDmNN13E_R9iVMVWaWmaDy3CWH/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1UPtF6FBfD34hFZqpQt1oXeTogDgOF82G",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E16.The.Hidden.Enemy.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1UPtF6FBfD34hFZqpQt1oXeTogDgOF82G/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "18Cyn2VvxFIZIYowpVPrCjQzFpcHaNoow",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E15.Trespass.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/18Cyn2VvxFIZIYowpVPrCjQzFpcHaNoow/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1B5L6Azjmj342bDw7EG5hdtPcuGIeV_Fc",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E14.Defenders.of.Peace.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1B5L6Azjmj342bDw7EG5hdtPcuGIeV_Fc/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "17c01fDza5HCyZQGsmXSrr-ynXUyvvsEZ",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E13.Jedi.Crash.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/17c01fDza5HCyZQGsmXSrr-ynXUyvvsEZ/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1kVZS-xUaEKPMvy1lcYzksqU918o-XNN5",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E12.The.Gungan.General.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1kVZS-xUaEKPMvy1lcYzksqU918o-XNN5/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1tWqYIWLLCCHc1qRdB7Mps-ejExOZOZh_",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E11.Dooku.Captured.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1tWqYIWLLCCHc1qRdB7Mps-ejExOZOZh_/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1vHcYOj2mR2J9E_FJSsLFNkJMJNrw_88L",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E10.Lair.of.Grievous.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1vHcYOj2mR2J9E_FJSsLFNkJMJNrw_88L/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1F2iDsL3KYg1JZV2etLrxaecr1e4tQQpg",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E09.Cloak.of.Darkness.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1F2iDsL3KYg1JZV2etLrxaecr1e4tQQpg/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1GCa0fz_iO8fWWz5g2IDwuJDsCwmTlFeK",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E08.Bombad.Jedi.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1GCa0fz_iO8fWWz5g2IDwuJDsCwmTlFeK/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1bjwh5lAYZ15rjJ99ZWFCe-kKUW46XIko",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E07.Duel.of.the.Droids.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1bjwh5lAYZ15rjJ99ZWFCe-kKUW46XIko/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1U0XcM8bkjZm0HJlH1Hf2N7aIKzB3fIDn",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E06.Downfall.of.a.Droid.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1U0XcM8bkjZm0HJlH1Hf2N7aIKzB3fIDn/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1hHjwlaRHVGaEupKRJg0RqRGngBycLj2D",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E05.Rookies.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1hHjwlaRHVGaEupKRJg0RqRGngBycLj2D/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "12z3TaCU9_aZ6o2u75uGJG25dPaA-d3X6",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E04.Destroy.Malevolence.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/12z3TaCU9_aZ6o2u75uGJG25dPaA-d3X6/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1-Lg5CMlFvGL65VA1pVVxUx7-E8CRCQQD",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E03.Shadow.of.Malevolence.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1-Lg5CMlFvGL65VA1pVVxUx7-E8CRCQQD/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1yEhTAQis43fldGguwT8_nbneIYIhmTfq",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E02.Rising.Malevolence.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1yEhTAQis43fldGguwT8_nbneIYIhmTfq/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1EJKL_ENRux93FNk_Xvc94-AtwxEYIJgU",
    "type": "file",
    "title": "Star.Wars.The.Clone.Wars.2008.S01E01.Ambush.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1EJKL_ENRux93FNk_Xvc94-AtwxEYIJgU/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "displayTitle": "Star Wars: The Clone Wars",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1N-HZaLYZCZQJrefz8fP4CeVAIoijgC3N",
    "type": "file",
    "title": "Dhurandhar-The.Revenge.2026.1080p.10Bit.HEVC.Hindi.DS4K.WEB-DL.5.1.ESub.x265-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1N-HZaLYZCZQJrefz8fP4CeVAIoijgC3N/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/ov8vrRLZGoXHpYjSY9Vpv1tHJX7.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gRoZG3Z0zJxgElmTsVHOl2dNYXe.jpg",
    "displayTitle": "Dhurandhar: The Revenge",
    "overview": "As rivals close in, the mission spirals into a personal war, spurring a bloodbath in Lyari. Navigating maddening power, a long-kept cover is now at stake!",
    "releaseDate": "2026-03-18",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "15iINfwHlbXWjnIvQAcYlz04ayzksUpmQ",
    "type": "file",
    "title": "The.Boys.S05E08.Blood.and.Bone.2160p.AMZN.WEB-DL.DUAL.DDP5.1.Atmos.DV.HDR10+.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/15iINfwHlbXWjnIvQAcYlz04ayzksUpmQ/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/in1R2dDc421JxsoRWaIIAqVI2KE.jpg",
    "backdrop": null,
    "displayTitle": "The Boys",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1-RNQu9Log50EFq5sL27Jq3FNKezEPJjn",
    "type": "file",
    "title": "FROM.S04E05.What.A.Long.Strange.Trip.Its.Been.2160p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1-RNQu9Log50EFq5sL27Jq3FNKezEPJjn/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/pRtJagIxpfODzzb0T0NAvZSzErC.jpg",
    "backdrop": null,
    "displayTitle": "From",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "163EYIIzM-at5MpKs_V7nzHiycyEqWLC-",
    "type": "file",
    "title": "The.Boys.S05E07.The.Frenchman.the.Female.and.the.Man.Called.Mothers.Milk.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/163EYIIzM-at5MpKs_V7nzHiycyEqWLC-/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/in1R2dDc421JxsoRWaIIAqVI2KE.jpg",
    "backdrop": null,
    "displayTitle": "The Boys",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "18bC6Q7knzT2VOXnDbSVzZf6i-eERvBp_",
    "type": "file",
    "title": "The.Boys.S05E07.The.Frenchman.the.Female.and.the.Man.Called.Mothers.Milk.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/18bC6Q7knzT2VOXnDbSVzZf6i-eERvBp_/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/in1R2dDc421JxsoRWaIIAqVI2KE.jpg",
    "backdrop": null,
    "displayTitle": "The Boys",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1V5ztPgKyCGjeOVC9tOM3pAOicBdCLlyR",
    "type": "file",
    "title": "A.Marvel.Television.Special.Presentation.--.The.Punisher.One.Last.Kill.2026.2160p.DSNP.WEB-DL.DDP5.1.Atmos.DV.HDR10P.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1V5ztPgKyCGjeOVC9tOM3pAOicBdCLlyR/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/qQclTgLMDvGBuUBFGHRipxkEwWR.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/qO55CD8tgVL1T4WKn6zYFFiD6lL.jpg",
    "displayTitle": "The Punisher: One Last Kill",
    "overview": "As Frank Castle searches for meaning beyond revenge, an unexpected force pulls him back into the fight.",
    "releaseDate": "2026-05-12",
    "rating": 8.2,
    "genre": "Movies"
  },
  {
    "id": "10kdcp1tezwgURhFSxpeElvaqGm5d2Rho",
    "type": "file",
    "title": "Project Hail Mary (2026) 2160p iT WEB-DL DV HDR 10bit HEVC [Hindi-Tamil-Telugu YTM DDP 5.1 + English DDPA 5.1] x265 (BYNDR-4kHDHub).mkv",
    "url": "https://drive.google.com/file/d/10kdcp1tezwgURhFSxpeElvaqGm5d2Rho/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/kWZ7RkvFqxjgmSzveIF4NwOG9qW.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/umtXaHDmICqfgoQGghx11Y3sSCW.jpg",
    "displayTitle": "Project Hail Mary",
    "overview": "Science teacher Ryland Grace wakes up on a spaceship light years from home with no recollection of who he is or how he got there. As his memory returns, he begins to uncover his mission: solve the riddle of the mysterious substance causing the sun to die out. He must call on his scientific knowledge and unorthodox ideas to save everything on Earth from extinction.",
    "releaseDate": "2026-03-15",
    "rating": 8.6,
    "genre": "Movies"
  },
  {
    "id": "1Zo63eYHGLPxz7AYLvw30YuHtG8dmxhKp",
    "type": "file",
    "title": "Project.Hail.Mary.2026.iMAX.1080p.10Bit.HEVC.DS4K.WEB-DL.Hindi.5.1-English.5.1.ESub.x265-HDHub4u.Ag.mkv",
    "url": "https://drive.google.com/file/d/1Zo63eYHGLPxz7AYLvw30YuHtG8dmxhKp/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/kWZ7RkvFqxjgmSzveIF4NwOG9qW.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/umtXaHDmICqfgoQGghx11Y3sSCW.jpg",
    "displayTitle": "Project Hail Mary",
    "overview": "Science teacher Ryland Grace wakes up on a spaceship light years from home with no recollection of who he is or how he got there. As his memory returns, he begins to uncover his mission: solve the riddle of the mysterious substance causing the sun to die out. He must call on his scientific knowledge and unorthodox ideas to save everything on Earth from extinction.",
    "releaseDate": "2026-03-15",
    "rating": 8.6,
    "genre": "Movies"
  },
  {
    "id": "1XHR7BvuvLfegpfuO5JHU7h6DlPrh-woe",
    "type": "file",
    "title": "FROM.S04E04.Of.Myths.and.Monsters.1080p.MGMP.WEB-DL.English.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1XHR7BvuvLfegpfuO5JHU7h6DlPrh-woe/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/pRtJagIxpfODzzb0T0NAvZSzErC.jpg",
    "backdrop": null,
    "displayTitle": "From",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1wM52nAg3HZCLrgJHAPp9ox4DJnc-W6v7",
    "type": "file",
    "title": "Love.Insurance.Kompany.2026.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1wM52nAg3HZCLrgJHAPp9ox4DJnc-W6v7/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/pOWlTPQtU7sBHaNyQtQS4pwLGuf.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/woos7rldBAKG99HmcbNZNpMjwNk.jpg",
    "displayTitle": "Love Insurance Kompany",
    "overview": "In 2040, an app premised on ensuring romance for all is used widely by the population. When the voice behind the app's AI realizes its misconception to true love, he embarks on a quest to prove that love does not come from a screen.",
    "releaseDate": "2026-04-10",
    "rating": 4.3,
    "genre": "Movies"
  },
  {
    "id": "1GRZy4w6LuMfG0KXEdO-s1pKPjlfFKDhe",
    "type": "file",
    "title": "The.Boys.S05E05.One-Shots.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1GRZy4w6LuMfG0KXEdO-s1pKPjlfFKDhe/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/in1R2dDc421JxsoRWaIIAqVI2KE.jpg",
    "backdrop": null,
    "displayTitle": "The Boys",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1MkCoaxGzTAT1yIHzmleSFHOOhgJzgcF1",
    "type": "file",
    "title": "The.Boys.S05E05.One-Shots.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1MkCoaxGzTAT1yIHzmleSFHOOhgJzgcF1/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/in1R2dDc421JxsoRWaIIAqVI2KE.jpg",
    "backdrop": null,
    "displayTitle": "The Boys",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1h1cja0yMgout2956FpIODjfOOoPPGfHx",
    "type": "file",
    "title": "Daredevil.Born.Again.S02E07.The.Hateful.Darkness.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1h1cja0yMgout2956FpIODjfOOoPPGfHx/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg",
    "backdrop": null,
    "displayTitle": "Daredevil Born Again",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1tJ6Gi51_g7oYW-Ow67NZx3FEVur09igX",
    "type": "file",
    "title": "They.will.Kill.You.2026.1080p.AMZN.WEB-DL.DDP5.1.Atmos.H.265-4kHDHub.com.mkv",
    "url": "https://drive.google.com/file/d/1tJ6Gi51_g7oYW-Ow67NZx3FEVur09igX/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/6oI4oQKTWMVUlr8Ivqydp28Ruu6.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/qnTdOizsXBzYu3uIbfhHSfE29TE.jpg",
    "displayTitle": "They Will Kill You",
    "overview": "A woman answers a help wanted ad to be a housekeeper in a mysterious New York City high-rise, unaware that she is entering a community that has seen a number of disappearances over the years and may be under the grip of a Satanic cult.",
    "releaseDate": "2026-03-25",
    "rating": 6.8,
    "genre": "Movies"
  },
  {
    "id": "1UrrctYBzRnc94iw7Rj-JNcvIY2v07aX0",
    "type": "file",
    "title": "Nukkad.Naatak.2026.1080p.NF.WEB-DL.Hindi.DDP5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1UrrctYBzRnc94iw7Rj-JNcvIY2v07aX0/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/ouT4jOENHVyQ1tvrVK78CP9CBoq.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/mvPs3asYSbVYobQAMw7kDaQQsxO.jpg",
    "displayTitle": "Nukkad Naatak",
    "overview": "After being caught robbing the college canteen, best friends Molshri and Shivang are expelled. To be reinstated, they must enroll five children from an impoverished slum into a local school.",
    "releaseDate": "2026-02-27",
    "rating": 10,
    "genre": "Movies"
  },
  {
    "id": "1elP6rpt7ajD8UxKS1Qq4Ha6LC3MhNmTp",
    "type": "file",
    "title": "Daredevil.Born.Again.S02E06.Requiem.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1elP6rpt7ajD8UxKS1Qq4Ha6LC3MhNmTp/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg",
    "backdrop": null,
    "displayTitle": "Daredevil Born Again",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1xW3PmQVlk-jv5oVi65YwYqNfenV5V7sU",
    "type": "file",
    "title": "TAYUAN.2023.1080p.VMX.WEB-DL.AAC2.0.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1xW3PmQVlk-jv5oVi65YwYqNfenV5V7sU/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/ovg8gQ0tWA27oO1VRFdfeAcEbhM.jpg",
    "backdrop": null,
    "displayTitle": "Tayuan",
    "overview": "Tayuan is the location of the first museum of the Cultural Revolution in China. However, this important Cultural Revolution museum was established with private funds. The reason for its construction here is that there is a tomb of the victims of the Cultural Revolution. This film documents the little-known massacre and the construction of the Cultural Revolution Museum in Shantou, Guangdong during the Cultural Revolution. However, a few years later, this museum was banned by the government.",
    "releaseDate": "2007-07-07",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1YgyYVoBh41_stK12dWLNdK5fgDSQyKW0",
    "type": "file",
    "title": "FROM.S04E01.The.Arrival.1080p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1YgyYVoBh41_stK12dWLNdK5fgDSQyKW0/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/pRtJagIxpfODzzb0T0NAvZSzErC.jpg",
    "backdrop": null,
    "displayTitle": "From",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1hMouvmOWpWNGEmX4NcBGXgBGoBrTic8a",
    "type": "file",
    "title": "Daredevil.Born.Again.S02E05.The.Grand.Design.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1hMouvmOWpWNGEmX4NcBGXgBGoBrTic8a/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg",
    "backdrop": null,
    "displayTitle": "Daredevil Born Again",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1uiKmOHGq1K5XIVBxLNAzdDP17z6sVKZf",
    "type": "file",
    "title": "Daredevil.Born.Again.S02E05.The.Grand.Design.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1uiKmOHGq1K5XIVBxLNAzdDP17z6sVKZf/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg",
    "backdrop": null,
    "displayTitle": "Daredevil Born Again",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1G-AB-b7nu_c2Mp4zrPeJzaLh3vGc57he",
    "type": "file",
    "title": "Invincible.S04E07.DONT.DO.ANYTHING.RASH.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1G-AB-b7nu_c2Mp4zrPeJzaLh3vGc57he/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/4tblBrslcKSifMVZ3TmtT2ukMor.jpg",
    "backdrop": null,
    "displayTitle": "Invincible",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1baklk6Ma246VGl5n1S_EM76852UXUdmb",
    "type": "file",
    "title": "The.Boys.S05E03.Every.One.of.You.Sons.of.Bitches.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1baklk6Ma246VGl5n1S_EM76852UXUdmb/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/in1R2dDc421JxsoRWaIIAqVI2KE.jpg",
    "backdrop": null,
    "displayTitle": "The Boys",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1g4_lK2Qa6Y5NKbTi7q1GA3wV97gyvvtp",
    "type": "file",
    "title": "Wuthering.Heights.2026.1080p.AMZN.WEB-DL.English.DDP5.1.Atmos.H.265-4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/1g4_lK2Qa6Y5NKbTi7q1GA3wV97gyvvtp",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/3YBce6dTh1D5oCMITXk2S5QhPt.jpg",
    "backdrop": null,
    "displayTitle": "Wuthering Heights",
    "overview": "",
    "releaseDate": "2026-01-01",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1CxBmFdVepVoZt6jTqXJDTJi1s4_xVXmZ",
    "type": "file",
    "title": "Wuthering.Heights.2026.1080p.AMZN.WEB-DL.English.DDP5.1.Atmos.H.265-4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1CxBmFdVepVoZt6jTqXJDTJi1s4_xVXmZ/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/3YBce6dTh1D5oCMITXk2S5QhPt.jpg",
    "backdrop": null,
    "displayTitle": "Wuthering Heights",
    "overview": "",
    "releaseDate": "2026-01-01",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1dW1wooUkeT5EwwB0F1LpZARErPf2jbVk",
    "type": "file",
    "title": "Wonder.Man.S01.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.264-4kHDHub",
    "url": "https://drive.google.com/drive/folders/1dW1wooUkeT5EwwB0F1LpZARErPf2jbVk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/6yy9nQlFt2l6UVWzrfhszFCaZ5C.jpg",
    "backdrop": null,
    "displayTitle": "Wonder Man",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "10ohmQZYRm_xilYEHyCvMqaCQMvwbr3oo",
    "type": "file",
    "title": "With.Love.2026.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/10ohmQZYRm_xilYEHyCvMqaCQMvwbr3oo",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/ifOkjnZ9Ggn8ZkintmXs8tJC8Oe.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/y2gAw8N9OnWr0clWFHLBJHEDxxb.jpg",
    "displayTitle": "From Russia with Love",
    "overview": "Agent 007 is back in the second installment of the James Bond series, this time battling a secret crime organization known as SPECTRE. Russians Rosa Klebb and Kronsteen are out to snatch a decoding device known as the Lektor, using the ravishing Tatiana to lure Bond into helping them. Bond willingly travels to meet Tatiana in Istanbul, where he must rely on his wits to escape with his life in a series of deadly encounters with the enemy.",
    "releaseDate": "1963-10-10",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "1FQzvomdtlbaX7JXKByA2GqHKAWLv3nds",
    "type": "file",
    "title": "With.Love.2026.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1FQzvomdtlbaX7JXKByA2GqHKAWLv3nds/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/ifOkjnZ9Ggn8ZkintmXs8tJC8Oe.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/y2gAw8N9OnWr0clWFHLBJHEDxxb.jpg",
    "displayTitle": "From Russia with Love",
    "overview": "Agent 007 is back in the second installment of the James Bond series, this time battling a secret crime organization known as SPECTRE. Russians Rosa Klebb and Kronsteen are out to snatch a decoding device known as the Lektor, using the ravishing Tatiana to lure Bond into helping them. Bond willingly travels to meet Tatiana in Istanbul, where he must rely on his wits to escape with his life in a series of deadly encounters with the enemy.",
    "releaseDate": "1963-10-10",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "16yTPKHUTQVgUHz0Cl5wLx7Z4BRlnauYi",
    "type": "file",
    "title": "With.Love.2026.1080p.10Bit.HEVC.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/16yTPKHUTQVgUHz0Cl5wLx7Z4BRlnauYi",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/ifOkjnZ9Ggn8ZkintmXs8tJC8Oe.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/y2gAw8N9OnWr0clWFHLBJHEDxxb.jpg",
    "displayTitle": "From Russia with Love",
    "overview": "Agent 007 is back in the second installment of the James Bond series, this time battling a secret crime organization known as SPECTRE. Russians Rosa Klebb and Kronsteen are out to snatch a decoding device known as the Lektor, using the ravishing Tatiana to lure Bond into helping them. Bond willingly travels to meet Tatiana in Istanbul, where he must rely on his wits to escape with his life in a series of deadly encounters with the enemy.",
    "releaseDate": "1963-10-10",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "1B2iXgPezka65zaAgFO4xEz4FA9NoCU-e",
    "type": "file",
    "title": "With.Love.2026.1080p.10Bit.HEVC.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1B2iXgPezka65zaAgFO4xEz4FA9NoCU-e/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/ifOkjnZ9Ggn8ZkintmXs8tJC8Oe.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/y2gAw8N9OnWr0clWFHLBJHEDxxb.jpg",
    "displayTitle": "From Russia with Love",
    "overview": "Agent 007 is back in the second installment of the James Bond series, this time battling a secret crime organization known as SPECTRE. Russians Rosa Klebb and Kronsteen are out to snatch a decoding device known as the Lektor, using the ravishing Tatiana to lure Bond into helping them. Bond willingly travels to meet Tatiana in Istanbul, where he must rely on his wits to escape with his life in a series of deadly encounters with the enemy.",
    "releaseDate": "1963-10-10",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "17_EB2KVl6NsZ2JmVyt4NOs0O_MBE-u-n",
    "type": "file",
    "title": "Uncut Gems (2019) 1080p 10bit BluRay HEVC [Hindi DDP 5.1 + English AAC 5.1] H.265 (SkumDog-4kHdHub.com)",
    "url": "https://drive.google.com/drive/folders/17_EB2KVl6NsZ2JmVyt4NOs0O_MBE-u-n",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/6XN1vxHc7kUSqNWtaQKN45J5x2v.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/5qTZGBHJNq6riBliYtOnH4yUN6x.jpg",
    "displayTitle": "Uncut Gems",
    "overview": "A charismatic New York City jeweler always on the lookout for the next big score makes a series of high-stakes bets that could lead to the windfall of a lifetime. Howard must perform a precarious high-wire act, balancing business, family, and encroaching adversaries on all sides in his relentless pursuit of the ultimate win.",
    "releaseDate": "2019-12-13",
    "rating": 7.2,
    "genre": "Movies"
  },
  {
    "id": "1UnD_o3biX9gVfSswu1VgoRMkNivN5__H",
    "type": "file",
    "title": "Uncut Gems (2019) 1080p 10bit BluRay HEVC [Hindi DDP 5.1 + English AAC 5.1] H.265 (SkumDog-4kHdHub.com).mkv",
    "url": "https://drive.google.com/file/d/1UnD_o3biX9gVfSswu1VgoRMkNivN5__H/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/6XN1vxHc7kUSqNWtaQKN45J5x2v.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/5qTZGBHJNq6riBliYtOnH4yUN6x.jpg",
    "displayTitle": "Uncut Gems",
    "overview": "A charismatic New York City jeweler always on the lookout for the next big score makes a series of high-stakes bets that could lead to the windfall of a lifetime. Howard must perform a precarious high-wire act, balancing business, family, and encroaching adversaries on all sides in his relentless pursuit of the ultimate win.",
    "releaseDate": "2019-12-13",
    "rating": 7.2,
    "genre": "Movies"
  },
  {
    "id": "1nPyXsELeuW5rVEyZmrPT1oG2RONOv7EE",
    "type": "file",
    "title": "Train Dreams (2025) 2160p NF 10bit WEB-DL SDR HEVC [Hindi DDP 5.1 + English DDPA 5.1] H.265 (CHDWEB-Ionicboy)",
    "url": "https://drive.google.com/drive/folders/1nPyXsELeuW5rVEyZmrPT1oG2RONOv7EE",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/jnaOmD9PmAkNjgVtCn17o7clOYe.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/u5NWHVhZ6HWc1fXnqn82cMar5St.jpg",
    "displayTitle": "Train Dreams",
    "overview": "A logger leads a life of quiet grace as he experiences love and loss during an era of monumental change in early 20th-century America.",
    "releaseDate": "2025-11-05",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1oB724nDH4sp0Tw64KtWxslxQmNItzEjz",
    "type": "file",
    "title": "Train Dreams (2025) 2160p NF 10bit WEB-DL SDR HEVC [Hindi DDP 5.1 + English DDPA 5.1] H.265 (CHDWEB-Ionicboy).mkv",
    "url": "https://drive.google.com/file/d/1oB724nDH4sp0Tw64KtWxslxQmNItzEjz/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/jnaOmD9PmAkNjgVtCn17o7clOYe.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/u5NWHVhZ6HWc1fXnqn82cMar5St.jpg",
    "displayTitle": "Train Dreams",
    "overview": "A logger leads a life of quiet grace as he experiences love and loss during an era of monumental change in early 20th-century America.",
    "releaseDate": "2025-11-05",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1L9Q9XvPd_gtc6jD0ac4Mc_RM58Iq4gJV",
    "type": "file",
    "title": "The.Sore.A.Wife.From.The.Future.2025.2160p.LBXD.WEB-DL.AAC5.1.H.264-WADU-4kHdHub",
    "url": "https://drive.google.com/drive/folders/1L9Q9XvPd_gtc6jD0ac4Mc_RM58Iq4gJV",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/wukOWaIn8VXWywiQjjCHlYhimIv.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/cX0BeteF2eCbvpXwvaXAKdjoD8v.jpg",
    "displayTitle": "Sore: Istri dari Masa Depan",
    "overview": "A young man living alone in Italy faces the mysterious arrival of a woman who claims to be his time-traveling wife from the future.",
    "releaseDate": "2017-02-01",
    "rating": 8.7,
    "genre": "TV Series"
  },
  {
    "id": "1kIq6pxaUFRMp44u150Grlf0LiU13kjxM",
    "type": "file",
    "title": "The.Sore.A.Wife.From.The.Future.2025.2160p.LBXD.WEB-DL.AAC5.1.H.264-WADU-4kHdHub.mkv",
    "url": "https://drive.google.com/file/d/1kIq6pxaUFRMp44u150Grlf0LiU13kjxM/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/wukOWaIn8VXWywiQjjCHlYhimIv.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/cX0BeteF2eCbvpXwvaXAKdjoD8v.jpg",
    "displayTitle": "Sore: Istri dari Masa Depan",
    "overview": "A young man living alone in Italy faces the mysterious arrival of a woman who claims to be his time-traveling wife from the future.",
    "releaseDate": "2017-02-01",
    "rating": 8.7,
    "genre": "TV Series"
  },
  {
    "id": "18dJkOmGdGcTxjTL62Mgk7SSR_Kjr_Ja3",
    "type": "file",
    "title": "The.Secret.Agent.2025.1080p.AMZN.WEB-DL.DDP5.1.H.264-4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/18dJkOmGdGcTxjTL62Mgk7SSR_Kjr_Ja3",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/iLE2YOmeboeTDC7GlOp1dzh1VFo.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eeGRpU64sIrRApjWXvTpK5Lep2K.jpg",
    "displayTitle": "The Secret Agent",
    "overview": "Brazil, 1977. Marcelo, a technology expert in his early 40s, is on the run. Hoping to reunite with his son, he travels to Recife during Carnival but soon realizes that the city is not the safe haven he was expecting.",
    "releaseDate": "2025-07-23",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "1MM53H-JiZECm8jXxQkOq-KqdZFOXpCWK",
    "type": "file",
    "title": "The.Secret.Agent.2025.1080p.AMZN.WEB-DL.DDP5.1.H.264-4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1MM53H-JiZECm8jXxQkOq-KqdZFOXpCWK/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/iLE2YOmeboeTDC7GlOp1dzh1VFo.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eeGRpU64sIrRApjWXvTpK5Lep2K.jpg",
    "displayTitle": "The Secret Agent",
    "overview": "Brazil, 1977. Marcelo, a technology expert in his early 40s, is on the run. Hoping to reunite with his son, he travels to Recife during Carnival but soon realizes that the city is not the safe haven he was expecting.",
    "releaseDate": "2025-07-23",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "1RZaA02qRPJX8JMDwrWhsAwkt8WaZPG8C",
    "type": "file",
    "title": "The.Running.Man.2025.1080p.AMZN.WEB-DL.Hindi.DDP5.1.English.DDP5.1.H.265-4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/1RZaA02qRPJX8JMDwrWhsAwkt8WaZPG8C",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/dKL78O9zxczVgjtNcQ9UkbYLzqX.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/8fMOzkMoTB7IR1z50yeOv40NOUU.jpg",
    "displayTitle": "The Running Man",
    "overview": "Desperate to save his sick daughter, working-class Ben Richards is convinced by The Running Man's charming but ruthless producer to enter the deadly competition game as a last resort. But Ben's defiance, instincts, and grit turn him into an unexpected fan favorite — and a threat to the entire system. As ratings skyrocket, so does the danger, and Ben must outwit not just the Hunters, but a nation addicted to watching him fall.",
    "releaseDate": "2025-11-11",
    "rating": 6.7,
    "genre": "Movies"
  },
  {
    "id": "19iKH_f9o4fCPLYF1FBNLFCrQNqnBbGht",
    "type": "file",
    "title": "The.Running.Man.2025.1080p.AMZN.WEB-DL.Hindi.DDP5.1.English.DDP5.1.H.265-4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/19iKH_f9o4fCPLYF1FBNLFCrQNqnBbGht/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/dKL78O9zxczVgjtNcQ9UkbYLzqX.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/8fMOzkMoTB7IR1z50yeOv40NOUU.jpg",
    "displayTitle": "The Running Man",
    "overview": "Desperate to save his sick daughter, working-class Ben Richards is convinced by The Running Man's charming but ruthless producer to enter the deadly competition game as a last resort. But Ben's defiance, instincts, and grit turn him into an unexpected fan favorite — and a threat to the entire system. As ratings skyrocket, so does the danger, and Ben must outwit not just the Hunters, but a nation addicted to watching him fall.",
    "releaseDate": "2025-11-11",
    "rating": 6.7,
    "genre": "Movies"
  },
  {
    "id": "1bQS23JbtkTKFHhNOHpm9F_BF4Q0XwQeQ",
    "type": "file",
    "title": "The.Rip.2026.1080p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.264-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1bQS23JbtkTKFHhNOHpm9F_BF4Q0XwQeQ",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/4wsYWH73Hb1B6noGIFaRQSAkuXj.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gFph0uq6i9gLwtvCKTYu41PoxoQ.jpg",
    "displayTitle": "The Rip",
    "overview": "Trust frays when a team of Miami cops discovers millions in cash inside a run-down stash house, calling everyone — and everything — into question.",
    "releaseDate": "2026-01-13",
    "rating": 7,
    "genre": "Movies"
  },
  {
    "id": "1Hiq7nigQAQ4bZiNr9a1fwL07brJ_oyLt",
    "type": "file",
    "title": "The.Rip.2026.1080p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1Hiq7nigQAQ4bZiNr9a1fwL07brJ_oyLt/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/4wsYWH73Hb1B6noGIFaRQSAkuXj.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gFph0uq6i9gLwtvCKTYu41PoxoQ.jpg",
    "displayTitle": "The Rip",
    "overview": "Trust frays when a team of Miami cops discovers millions in cash inside a run-down stash house, calling everyone — and everything — into question.",
    "releaseDate": "2026-01-13",
    "rating": 7,
    "genre": "Movies"
  },
  {
    "id": "12x4emO45TIVhZS8gkQE9t9G9HzulEPCi",
    "type": "file",
    "title": "The.Pitt.S02E01.700.A.M.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.DV.HDR.H.265-4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/12x4emO45TIVhZS8gkQE9t9G9HzulEPCi",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/kvFSpESyBZMjaeOJDx7RS3P1jey.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7Sgo1XdCrIpJpiNsTPMi9vwKSuC.jpg",
    "displayTitle": "The Pitt",
    "overview": "The staff of Pittsburgh's Trauma Medical Center work around the clock to save lives in an overcrowded and underfunded emergency department.",
    "releaseDate": "2025-01-09",
    "rating": 8.7,
    "genre": "TV Series"
  },
  {
    "id": "1EW7ia9nZkmrwRBQzeM2wfZLY6EAaumvN",
    "type": "file",
    "title": "The.Pitt.S02E01.700.A.M.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.DV.HDR.H.265-4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1EW7ia9nZkmrwRBQzeM2wfZLY6EAaumvN/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/kvFSpESyBZMjaeOJDx7RS3P1jey.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7Sgo1XdCrIpJpiNsTPMi9vwKSuC.jpg",
    "displayTitle": "The Pitt",
    "overview": "The staff of Pittsburgh's Trauma Medical Center work around the clock to save lives in an overcrowded and underfunded emergency department.",
    "releaseDate": "2025-01-09",
    "rating": 8.7,
    "genre": "TV Series"
  },
  {
    "id": "1z9ZqXq5YVIv6h9w1ZHK_m9jhfXBJVP23",
    "type": "file",
    "title": "The.Family.Man.S03E07.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1z9ZqXq5YVIv6h9w1ZHK_m9jhfXBJVP23",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1W_ds-yO-QTo_6ut4ZJkiDNXlO6hzcv5q",
    "type": "file",
    "title": "The.Family.Man.S03E07.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1W_ds-yO-QTo_6ut4ZJkiDNXlO6hzcv5q/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "12xppUmo9wLRCw5PSLkw0VM4jO3jOQX-k",
    "type": "file",
    "title": "The.Family.Man.S03E06.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/12xppUmo9wLRCw5PSLkw0VM4jO3jOQX-k",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1a_TAwTqoB4VJwWZnnsJ4uIP7oYj0awaZ",
    "type": "file",
    "title": "The.Family.Man.S03E06.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1a_TAwTqoB4VJwWZnnsJ4uIP7oYj0awaZ/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1dylII5JzafZmnOQVsEqsPOZCqoqL7TXk",
    "type": "file",
    "title": "The.Family.Man.S03E05.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1dylII5JzafZmnOQVsEqsPOZCqoqL7TXk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1NeIrjZRT7G-rcLjvcTao1wOkx5msA5rJ",
    "type": "file",
    "title": "The.Family.Man.S03E05.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1NeIrjZRT7G-rcLjvcTao1wOkx5msA5rJ/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1YA-WXaRei4R86_f3AX1I8ormyaPwckG1",
    "type": "file",
    "title": "The.Family.Man.S03E04.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1YA-WXaRei4R86_f3AX1I8ormyaPwckG1",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1FVziXks8mfWfXvhhhervHLpuSIVE_G3O",
    "type": "file",
    "title": "The.Family.Man.S03E04.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1FVziXks8mfWfXvhhhervHLpuSIVE_G3O/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1KY6-bSL9QvvvpdL4-XxYD5MOY0qSJt9w",
    "type": "file",
    "title": "The.Family.Man.S03E03.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1KY6-bSL9QvvvpdL4-XxYD5MOY0qSJt9w",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1Xr9oDDFkhW9BVFY2jOV-RzKzUrGBHYsg",
    "type": "file",
    "title": "The.Family.Man.S03E03.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1Xr9oDDFkhW9BVFY2jOV-RzKzUrGBHYsg/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "10EUBLCp2Nf2SReOOl6VHPuE-ubDAEmZe",
    "type": "file",
    "title": "The.Family.Man.S03E02.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/10EUBLCp2Nf2SReOOl6VHPuE-ubDAEmZe",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1cxa-kxWMcxrrohzbSaR063KFMIoa6SKR",
    "type": "file",
    "title": "The.Family.Man.S03E02.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1cxa-kxWMcxrrohzbSaR063KFMIoa6SKR/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1ePv9kNnXriBpzIMuZ6kDGEkrUxz3TTJy",
    "type": "file",
    "title": "The.Family.Man.S03E01.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1ePv9kNnXriBpzIMuZ6kDGEkrUxz3TTJy",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1oOooEDGSm7gJINFFpBWkydRKvMQ6OVvg",
    "type": "file",
    "title": "The.Family.Man.S03E01.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1oOooEDGSm7gJINFFpBWkydRKvMQ6OVvg/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "displayTitle": "The Family Man",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1sj0FEgC5TLSmbhT3O9KdgHuvRK2epGcA",
    "type": "file",
    "title": "The.Boys.S05E02.Teenage.Kix.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1sj0FEgC5TLSmbhT3O9KdgHuvRK2epGcA",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/in1R2dDc421JxsoRWaIIAqVI2KE.jpg",
    "backdrop": null,
    "displayTitle": "The Boys",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "17zBkrPgRdg9qDyAn6iIovKM0GRW4eYWO",
    "type": "file",
    "title": "The.Boys.S05E02.Teenage.Kix.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/17zBkrPgRdg9qDyAn6iIovKM0GRW4eYWO/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/in1R2dDc421JxsoRWaIIAqVI2KE.jpg",
    "backdrop": null,
    "displayTitle": "The Boys",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "119qdq-gK_pBwARkwAYjZ0dh2fzwv6bUI",
    "type": "file",
    "title": "The.Bengal.Files.2025.UNCUT.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/119qdq-gK_pBwARkwAYjZ0dh2fzwv6bUI",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/3gbZh1S735CLz7NwFRb7bycUWkP.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/ncvfuh7OZG46Ohiw73RQfKVNecO.jpg",
    "displayTitle": "The Bengal Files",
    "overview": "A criminal investigator uncovers a web of corruption during a missing person investigation, while a figure connected to the case reflects on the communal violence which broke out ahead of India's partition.",
    "releaseDate": "2025-09-05",
    "rating": 6.1,
    "genre": "Movies"
  },
  {
    "id": "17kSDS1vDKrWYQnoekVIRl78oetjyMsnl",
    "type": "file",
    "title": "The.Bengal.Files.2025.UNCUT.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/17kSDS1vDKrWYQnoekVIRl78oetjyMsnl/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/3gbZh1S735CLz7NwFRb7bycUWkP.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/ncvfuh7OZG46Ohiw73RQfKVNecO.jpg",
    "displayTitle": "The Bengal Files",
    "overview": "A criminal investigator uncovers a web of corruption during a missing person investigation, while a figure connected to the case reflects on the communal violence which broke out ahead of India's partition.",
    "releaseDate": "2025-09-05",
    "rating": 6.1,
    "genre": "Movies"
  },
  {
    "id": "1S4eDp0YVibnT5s58z1fA5zpPouKBWVFo",
    "type": "file",
    "title": "The.Ba---ds.of.Bollywood.S01.1080p.NF.WEB-DL.Hindi.DDPA5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1S4eDp0YVibnT5s58z1fA5zpPouKBWVFo",
    "color": "bg-[#ffde00]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "The Ba---ds Of Bollywood S01 Ddpa5 1 Esub -Hdhub4u Ms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1-JAHPrT_48mNE4ntgCVfyCT3nu7xQja8",
    "type": "file",
    "title": "Stranger.Things.S05E06.Chapter.Six.Escape.from.Camazotz.1080p.NF.WEB-DL.Multi.DDP5.1.H.264-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1-JAHPrT_48mNE4ntgCVfyCT3nu7xQja8",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    "displayTitle": "Stranger Things",
    "overview": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    "releaseDate": "2016-07-15",
    "rating": 8.5,
    "genre": "TV Series"
  },
  {
    "id": "1iyrllOFADISPoBREkjHQLDT-GxczOA0b",
    "type": "file",
    "title": "Stranger.Things.S05E06.Chapter.Six.Escape.from.Camazotz.1080p.NF.WEB-DL.Multi.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1iyrllOFADISPoBREkjHQLDT-GxczOA0b/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    "displayTitle": "Stranger Things",
    "overview": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    "releaseDate": "2016-07-15",
    "rating": 8.5,
    "genre": "TV Series"
  },
  {
    "id": "1-Ei56UnO9W-SMpyQXbJMPi1D8BlD4A6C",
    "type": "file",
    "title": "Stranger.Things.S05E05.Chapter.Five.Shock.Jock.1080p.NF.WEB-DL.Multi.DDP5.1.H.264-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1-Ei56UnO9W-SMpyQXbJMPi1D8BlD4A6C",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    "displayTitle": "Stranger Things",
    "overview": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    "releaseDate": "2016-07-15",
    "rating": 8.5,
    "genre": "TV Series"
  },
  {
    "id": "1DNnRPzax5i_ahCiTj41iA0yB10GS8iHP",
    "type": "file",
    "title": "Stranger.Things.S05E05.Chapter.Five.Shock.Jock.1080p.NF.WEB-DL.Multi.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1DNnRPzax5i_ahCiTj41iA0yB10GS8iHP/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    "displayTitle": "Stranger Things",
    "overview": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    "releaseDate": "2016-07-15",
    "rating": 8.5,
    "genre": "TV Series"
  },
  {
    "id": "1-YXD2ZozeOz2qEb3EsaI3-Tx7xUTg6Pk",
    "type": "file",
    "title": "Stranger.Things.S05E04.Chapter.Four.Sorcerer.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1-YXD2ZozeOz2qEb3EsaI3-Tx7xUTg6Pk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    "displayTitle": "Stranger Things",
    "overview": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    "releaseDate": "2016-07-15",
    "rating": 8.5,
    "genre": "TV Series"
  },
  {
    "id": "1AwypyBqju0jX6rg8by_2yuSJYfSNzOyh",
    "type": "file",
    "title": "Stranger.Things.S05E04.Chapter.Four.Sorcerer.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1AwypyBqju0jX6rg8by_2yuSJYfSNzOyh/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    "displayTitle": "Stranger Things",
    "overview": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    "releaseDate": "2016-07-15",
    "rating": 8.5,
    "genre": "TV Series"
  },
  {
    "id": "1Bay0EWGsMPJ8v2HOwifYXWIYqrg8Hgah",
    "type": "file",
    "title": "Stranger.Things.S05E03.Chapter.Three.The.Turnbow.Trap.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1Bay0EWGsMPJ8v2HOwifYXWIYqrg8Hgah",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    "displayTitle": "Stranger Things",
    "overview": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    "releaseDate": "2016-07-15",
    "rating": 8.5,
    "genre": "TV Series"
  },
  {
    "id": "1418I4xHoOEQ5e0WzXdyTdLrLbUeAjt28",
    "type": "file",
    "title": "Stranger.Things.S05E03.Chapter.Three.The.Turnbow.Trap.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1418I4xHoOEQ5e0WzXdyTdLrLbUeAjt28/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    "displayTitle": "Stranger Things",
    "overview": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    "releaseDate": "2016-07-15",
    "rating": 8.5,
    "genre": "TV Series"
  },
  {
    "id": "1vAVHUpAuwREH70-x-h5dH14NQCZCflQo",
    "type": "file",
    "title": "Stranger.Things.S05E02.Chapter.Two.The.Vanishing.of.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1vAVHUpAuwREH70-x-h5dH14NQCZCflQo",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    "displayTitle": "Stranger Things",
    "overview": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    "releaseDate": "2016-07-15",
    "rating": 8.5,
    "genre": "TV Series"
  },
  {
    "id": "1VxFD0hco2JnTF7Cyl9JBwvWQgfxRtadY",
    "type": "file",
    "title": "Stranger.Things.S05E02.Chapter.Two.The.Vanishing.of.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1VxFD0hco2JnTF7Cyl9JBwvWQgfxRtadY/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    "displayTitle": "Stranger Things",
    "overview": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    "releaseDate": "2016-07-15",
    "rating": 8.5,
    "genre": "TV Series"
  },
  {
    "id": "16eSRsEQHSsodzHHxK9sBgHLO7491lWfk",
    "type": "file",
    "title": "Stranger.Things.S05E01.Chapter.One.The.Crawl.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/16eSRsEQHSsodzHHxK9sBgHLO7491lWfk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    "displayTitle": "Stranger Things",
    "overview": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    "releaseDate": "2016-07-15",
    "rating": 8.5,
    "genre": "TV Series"
  },
  {
    "id": "1jEo5UrNrq955cgsya7NbQbq_Gt1fV9oE",
    "type": "file",
    "title": "Stranger.Things.S05E01.Chapter.One.The.Crawl.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1jEo5UrNrq955cgsya7NbQbq_Gt1fV9oE/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    "displayTitle": "Stranger Things",
    "overview": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    "releaseDate": "2016-07-15",
    "rating": 8.5,
    "genre": "TV Series"
  },
  {
    "id": "1XMSKxLB4p8NF-d7FUShNHrLvB5zoOF8H",
    "type": "file",
    "title": "Star.Wars.Andor.S01.1080p.10Bit.BluRay.Hindi.5.1-English.5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1XMSKxLB4p8NF-d7FUShNHrLvB5zoOF8H",
    "color": "bg-[#ffc8dd]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "Star Wars Andor S01 5 1- 5 1 -Hdhub4u Ms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1TLJwooS8eWF5wZr6R6aTknl0VDI6a4Xz",
    "type": "file",
    "title": "Severance.S01.1080p.WEB-DL.English.5.1.ESub.x264-HDHub4u.Tv",
    "url": "https://drive.google.com/drive/folders/1TLJwooS8eWF5wZr6R6aTknl0VDI6a4Xz",
    "color": "bg-[#90f1ef]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "Severance S01 5 1 Esub -Hdhub4u Tv",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1Dbsryto3znx4qZcjLp9dD9vVP8fqjCX5",
    "type": "file",
    "title": "Sentenced.to.Be.a.Hero.S01E01.Sentence.Support.Retreat.From.Couveunge.Forest.1080p.AMZN.WEB-DL.Multi.DDP2.0.H.264-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1Dbsryto3znx4qZcjLp9dD9vVP8fqjCX5",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/kzyNxTZFcWjkYJU9T9aJ8vXTAFN.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/k8uBEraJWZf9o7oJbaVHrECwvjC.jpg",
    "displayTitle": "Sentenced to Be a Hero",
    "overview": "In a world where heroism is a punishment, Xylo Forbartz, a condemned goddess killer, battles endless hordes of monstrous abominations as part of Penal Hero Unit 9004. Death is no escape, only a cycle of resurrection and relentless combat. But when Xylo encounters a mysterious new goddess, their unlikely alliance sparks a rebellion that could shatter the chains of eternal punishment.",
    "releaseDate": "2026-01-03",
    "rating": 8.2,
    "genre": "TV Series"
  },
  {
    "id": "1P_c-M_e_XfMmMg_E5f-kDM49eCSzCMeb",
    "type": "file",
    "title": "Sentenced.to.Be.a.Hero.S01E01.Sentence.Support.Retreat.From.Couveunge.Forest.1080p.AMZN.WEB-DL.Multi.DDP2.0.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1P_c-M_e_XfMmMg_E5f-kDM49eCSzCMeb/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/kzyNxTZFcWjkYJU9T9aJ8vXTAFN.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/k8uBEraJWZf9o7oJbaVHrECwvjC.jpg",
    "displayTitle": "Sentenced to Be a Hero",
    "overview": "In a world where heroism is a punishment, Xylo Forbartz, a condemned goddess killer, battles endless hordes of monstrous abominations as part of Penal Hero Unit 9004. Death is no escape, only a cycle of resurrection and relentless combat. But when Xylo encounters a mysterious new goddess, their unlikely alliance sparks a rebellion that could shatter the chains of eternal punishment.",
    "releaseDate": "2026-01-03",
    "rating": 8.2,
    "genre": "TV Series"
  },
  {
    "id": "1IFqEPOkbkq71uHyYOo1TFc5-v1eMyATJ",
    "type": "file",
    "title": "Sarvam.Maya.2025.DS4K.1080p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1IFqEPOkbkq71uHyYOo1TFc5-v1eMyATJ",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/ntyO3ngllfNxDMkZ2QxHytwFzxT.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7PKHa6bPXTJXcqdMsK4uwV5q96h.jpg",
    "displayTitle": "Sarvam Maya",
    "overview": "An atheist priest's life is upended after performing an exorcism, bonding with a charming spirit who helps him pursue music and heal his past.",
    "releaseDate": "2025-12-25",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "1oRSAnWt8_1zRoqJkcDV299ovgUlV8V75",
    "type": "file",
    "title": "Sarvam.Maya.2025.DS4K.1080p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1oRSAnWt8_1zRoqJkcDV299ovgUlV8V75/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/ntyO3ngllfNxDMkZ2QxHytwFzxT.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7PKHa6bPXTJXcqdMsK4uwV5q96h.jpg",
    "displayTitle": "Sarvam Maya",
    "overview": "An atheist priest's life is upended after performing an exorcism, bonding with a charming spirit who helps him pursue music and heal his past.",
    "releaseDate": "2025-12-25",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "106Eo3LQIqlFOpbR5ix2snGxnITDpGtHT",
    "type": "file",
    "title": "Predator - Badlands (2025) 1080p BluRay 10bit HEVC [Hindi-Tamil-Telugu DDP 5.1 + English DDP 7.1] x265 (WiKi-4kHDHub)",
    "url": "https://drive.google.com/drive/folders/106Eo3LQIqlFOpbR5ix2snGxnITDpGtHT",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/pHpq9yNUIo6aDoCXEBzjSolywgz.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/82lM4GJ9uuNvNDOEpxFy77uv4Ak.jpg",
    "displayTitle": "Predator: Badlands",
    "overview": "Cast out from his clan, a young Predator finds an unlikely ally in a damaged android and embarks on a treacherous journey in search of the ultimate adversary.",
    "releaseDate": "2025-11-05",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "1taKUaUH0Gx2_kucQPtDuoUWSL1UK43SG",
    "type": "file",
    "title": "Predator - Badlands (2025) 1080p BluRay 10bit HEVC [Hindi-Tamil-Telugu DDP 5.1 + English DDP 7.1] x265 (WiKi-4kHDHub).mkv",
    "url": "https://drive.google.com/file/d/1taKUaUH0Gx2_kucQPtDuoUWSL1UK43SG/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/pHpq9yNUIo6aDoCXEBzjSolywgz.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/82lM4GJ9uuNvNDOEpxFy77uv4Ak.jpg",
    "displayTitle": "Predator: Badlands",
    "overview": "Cast out from his clan, a young Predator finds an unlikely ally in a damaged android and embarks on a treacherous journey in search of the ultimate adversary.",
    "releaseDate": "2025-11-05",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "1rGXqROx8BTr947sLrhi38vG8goMmLgDv",
    "type": "file",
    "title": "Pluribus.S01E09.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com",
    "url": "https://drive.google.com/drive/folders/1rGXqROx8BTr947sLrhi38vG8goMmLgDv",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1e7thzOXSXnf6xXMA_2OjtJQW0-A_LKDI",
    "type": "file",
    "title": "Pluribus.S01E09.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com.mkv",
    "url": "https://drive.google.com/file/d/1e7thzOXSXnf6xXMA_2OjtJQW0-A_LKDI/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1GnPdEDSze6yVDvBSO_wzN-GXwAysSMVN",
    "type": "file",
    "title": "Pluribus.S01E08.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com",
    "url": "https://drive.google.com/drive/folders/1GnPdEDSze6yVDvBSO_wzN-GXwAysSMVN",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1KrrCCarGgB03CJbc8-v8l2qDCrSUOfCe",
    "type": "file",
    "title": "Pluribus.S01E08.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com.mkv",
    "url": "https://drive.google.com/file/d/1KrrCCarGgB03CJbc8-v8l2qDCrSUOfCe/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1CXL3lPVtu4Er7SXdaWQUc7R1lDMjTq72",
    "type": "file",
    "title": "Pluribus.S01E07.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1CXL3lPVtu4Er7SXdaWQUc7R1lDMjTq72",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "10snonzKSqWz2aBLNudLxOT_VgTiuX-Sx",
    "type": "file",
    "title": "Pluribus.S01E07.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/10snonzKSqWz2aBLNudLxOT_VgTiuX-Sx/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1J_FbI9htybvyld80j1juCJGZ9iTRjBug",
    "type": "file",
    "title": "Pluribus.S01E06.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com",
    "url": "https://drive.google.com/drive/folders/1J_FbI9htybvyld80j1juCJGZ9iTRjBug",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1uX8HOYshJxrGjZCyctspe-vlWatkjOZU",
    "type": "file",
    "title": "Pluribus.S01E06.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com.mkv",
    "url": "https://drive.google.com/file/d/1uX8HOYshJxrGjZCyctspe-vlWatkjOZU/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1Of9nQePeVV2x2vwQgscDL3zOOEl6kU8_",
    "type": "file",
    "title": "Pluribus.S01E05.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1Of9nQePeVV2x2vwQgscDL3zOOEl6kU8_",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1yGyENTLVhDkvFAOn56Erg6nLH3Q-Pdc6",
    "type": "file",
    "title": "Pluribus.S01E05.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1yGyENTLVhDkvFAOn56Erg6nLH3Q-Pdc6/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1qdsVahidXKR_ONec8ZRu948qx8uB3XUk",
    "type": "file",
    "title": "Pluribus.S01E04.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com",
    "url": "https://drive.google.com/drive/folders/1qdsVahidXKR_ONec8ZRu948qx8uB3XUk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1vv3bGfYs5jrvl7xRAXelAB3yNqv1QViI",
    "type": "file",
    "title": "Pluribus.S01E04.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com.mkv",
    "url": "https://drive.google.com/file/d/1vv3bGfYs5jrvl7xRAXelAB3yNqv1QViI/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1vdKhjxd9ZSs8dysE9tv2fHuFIjXiJaCl",
    "type": "file",
    "title": "Pluribus.S01E03.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1vdKhjxd9ZSs8dysE9tv2fHuFIjXiJaCl",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1pEorJXEvWVsPC_s5eyT9Sspwm-XFX89E",
    "type": "file",
    "title": "Pluribus.S01E03.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1pEorJXEvWVsPC_s5eyT9Sspwm-XFX89E/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1Yu4eQ2l-vL0Ttf-0fsTw_qDGhAKsDM6W",
    "type": "file",
    "title": "Pluribus.S01E02.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1Yu4eQ2l-vL0Ttf-0fsTw_qDGhAKsDM6W",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1xNxCRD6sc62iw03bCC1DKRgoP_8GKLbD",
    "type": "file",
    "title": "Pluribus.S01E02.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1xNxCRD6sc62iw03bCC1DKRgoP_8GKLbD/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "1hfwzk1fD1t2HeMvxaLceQFIjEWmpE12S",
    "type": "file",
    "title": "Pluribus.S01E01.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1hfwzk1fD1t2HeMvxaLceQFIjEWmpE12S",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "114tTGi4r9v-JGh6LD0NnOfAIxw5ek3OX",
    "type": "file",
    "title": "Pluribus.S01E01.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/114tTGi4r9v-JGh6LD0NnOfAIxw5ek3OX/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "displayTitle": "Pluribus",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "genre": "TV Series"
  },
  {
    "id": "16fsiK_ujyA7Dx4xyoiPNceMBVHtUK-al",
    "type": "file",
    "title": "Peacemaker S02E08 2160p CRAV WEB-DL SDR 10bit HEVC [Hindi DDP 2.0 + English DDP Atmos 5.1] x265 (PrimeFix-LUMiX)",
    "url": "https://drive.google.com/drive/folders/16fsiK_ujyA7Dx4xyoiPNceMBVHtUK-al",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/yb4F1Oocq8GfQt6iIuAgYEBokhG.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/aJcUU3LMlqMKBi8L3eaxGfAbd4G.jpg",
    "displayTitle": "Peacemaker",
    "overview": "The continuing story of Peacemaker, a vainglorious superhero/supervillain who believes in peace at any cost — no matter how many people he has to kill. After a miraculous recovery from his duel with Bloodsport, Peacemaker soon discovers that his freedom comes at a price.",
    "releaseDate": "2022-01-13",
    "rating": 8.2,
    "genre": "TV Series"
  },
  {
    "id": "1PH2NsF4iNioR5mKEz6ZImA-elADxpGBL",
    "type": "file",
    "title": "Peacemaker S02E08 2160p CRAV WEB-DL SDR 10bit HEVC [Hindi DDP 2.0 + English DDP Atmos 5.1] x265 (PrimeFix-LUMiX).mkv",
    "url": "https://drive.google.com/file/d/1PH2NsF4iNioR5mKEz6ZImA-elADxpGBL/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/yb4F1Oocq8GfQt6iIuAgYEBokhG.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/aJcUU3LMlqMKBi8L3eaxGfAbd4G.jpg",
    "displayTitle": "Peacemaker",
    "overview": "The continuing story of Peacemaker, a vainglorious superhero/supervillain who believes in peace at any cost — no matter how many people he has to kill. After a miraculous recovery from his duel with Bloodsport, Peacemaker soon discovers that his freedom comes at a price.",
    "releaseDate": "2022-01-13",
    "rating": 8.2,
    "genre": "TV Series"
  },
  {
    "id": "1LdNhE4QSAGIBjNNKLOXIKeloPa4yjO5M",
    "type": "file",
    "title": "Peacemaker S02E06 2160p HMAX WEB-DL DV HDR 10bit HEVC [Hindi DDP 2.0 + English DDP Atmos 5.1] x265 (FLUX-LUMiX)",
    "url": "https://drive.google.com/drive/folders/1LdNhE4QSAGIBjNNKLOXIKeloPa4yjO5M",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/yb4F1Oocq8GfQt6iIuAgYEBokhG.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/aJcUU3LMlqMKBi8L3eaxGfAbd4G.jpg",
    "displayTitle": "Peacemaker",
    "overview": "The continuing story of Peacemaker, a vainglorious superhero/supervillain who believes in peace at any cost — no matter how many people he has to kill. After a miraculous recovery from his duel with Bloodsport, Peacemaker soon discovers that his freedom comes at a price.",
    "releaseDate": "2022-01-13",
    "rating": 8.2,
    "genre": "TV Series"
  },
  {
    "id": "1uctpGcicoV0dB9xp3JZA6c3eh1eQTJjL",
    "type": "file",
    "title": "Peacemaker S02E06 2160p HMAX WEB-DL DV HDR 10bit HEVC [Hindi DDP 2.0 + English DDP Atmos 5.1] x265 (FLUX-LUMiX).mkv",
    "url": "https://drive.google.com/file/d/1uctpGcicoV0dB9xp3JZA6c3eh1eQTJjL/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/yb4F1Oocq8GfQt6iIuAgYEBokhG.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/aJcUU3LMlqMKBi8L3eaxGfAbd4G.jpg",
    "displayTitle": "Peacemaker",
    "overview": "The continuing story of Peacemaker, a vainglorious superhero/supervillain who believes in peace at any cost — no matter how many people he has to kill. After a miraculous recovery from his duel with Bloodsport, Peacemaker soon discovers that his freedom comes at a price.",
    "releaseDate": "2022-01-13",
    "rating": 8.2,
    "genre": "TV Series"
  },
  {
    "id": "1FI2MwW18760hnuK_x1Ll5IMDYllN2Rhr",
    "type": "file",
    "title": "Peacemaker S02E04 2160p CRAV WEB-DL SDR 10bit HEVC [Hindi DDP 2.0 + English DDP Atmos 5.1] x265 (WADU-LUMiX)",
    "url": "https://drive.google.com/drive/folders/1FI2MwW18760hnuK_x1Ll5IMDYllN2Rhr",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/yb4F1Oocq8GfQt6iIuAgYEBokhG.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/aJcUU3LMlqMKBi8L3eaxGfAbd4G.jpg",
    "displayTitle": "Peacemaker",
    "overview": "The continuing story of Peacemaker, a vainglorious superhero/supervillain who believes in peace at any cost — no matter how many people he has to kill. After a miraculous recovery from his duel with Bloodsport, Peacemaker soon discovers that his freedom comes at a price.",
    "releaseDate": "2022-01-13",
    "rating": 8.2,
    "genre": "TV Series"
  },
  {
    "id": "17AKfCMjlIu6MNvhAqfkuynfSwU8u7btm",
    "type": "file",
    "title": "Peacemaker S02E04 2160p CRAV WEB-DL SDR 10bit HEVC [Hindi DDP 2.0 + English DDP Atmos 5.1] x265 (WADU-LUMiX).mkv",
    "url": "https://drive.google.com/file/d/17AKfCMjlIu6MNvhAqfkuynfSwU8u7btm/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/yb4F1Oocq8GfQt6iIuAgYEBokhG.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/aJcUU3LMlqMKBi8L3eaxGfAbd4G.jpg",
    "displayTitle": "Peacemaker",
    "overview": "The continuing story of Peacemaker, a vainglorious superhero/supervillain who believes in peace at any cost — no matter how many people he has to kill. After a miraculous recovery from his duel with Bloodsport, Peacemaker soon discovers that his freedom comes at a price.",
    "releaseDate": "2022-01-13",
    "rating": 8.2,
    "genre": "TV Series"
  },
  {
    "id": "1YPMm90fv2Vt48MyAVPDRSOknGQY9pBhF",
    "type": "file",
    "title": "ONE.PIECE.S02E08.DEER.AND.LOATHING.IN.DRUM.KINGDOM.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1YPMm90fv2Vt48MyAVPDRSOknGQY9pBhF",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/blWCPEqDGLBuLB9u89CxP9ORQP4.jpg",
    "backdrop": null,
    "displayTitle": "One Piece",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Anime"
  },
  {
    "id": "13badxM69BePNJPJOusfqVtCn9WcGTMA2",
    "type": "file",
    "title": "ONE.PIECE.S02E08.DEER.AND.LOATHING.IN.DRUM.KINGDOM.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/13badxM69BePNJPJOusfqVtCn9WcGTMA2/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/blWCPEqDGLBuLB9u89CxP9ORQP4.jpg",
    "backdrop": null,
    "displayTitle": "One Piece",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Anime"
  },
  {
    "id": "1-p3QohyTPizuhXDRZhNzxhSK6ZyJPHyU",
    "type": "file",
    "title": "ONE.PIECE.S02E07.REINDEER.SHAMES.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1-p3QohyTPizuhXDRZhNzxhSK6ZyJPHyU",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/blWCPEqDGLBuLB9u89CxP9ORQP4.jpg",
    "backdrop": null,
    "displayTitle": "One Piece",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Anime"
  },
  {
    "id": "1V0Xhkd0aOxkBQ_qR76dlQIgviBHUBN-g",
    "type": "file",
    "title": "ONE.PIECE.S02E07.REINDEER.SHAMES.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1V0Xhkd0aOxkBQ_qR76dlQIgviBHUBN-g/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/blWCPEqDGLBuLB9u89CxP9ORQP4.jpg",
    "backdrop": null,
    "displayTitle": "One Piece",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Anime"
  },
  {
    "id": "193Zx-YhWBfPXnIOsRFuWHQl_jycAHjtf",
    "type": "file",
    "title": "ONE.PIECE.S02E06.NAMI.DEEREST.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/193Zx-YhWBfPXnIOsRFuWHQl_jycAHjtf",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/blWCPEqDGLBuLB9u89CxP9ORQP4.jpg",
    "backdrop": null,
    "displayTitle": "One Piece",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Anime"
  },
  {
    "id": "1w0zZAH4TuVFqsJkSK28Moh8b08jG9vN2",
    "type": "file",
    "title": "ONE.PIECE.S02E06.NAMI.DEEREST.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1w0zZAH4TuVFqsJkSK28Moh8b08jG9vN2/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/blWCPEqDGLBuLB9u89CxP9ORQP4.jpg",
    "backdrop": null,
    "displayTitle": "One Piece",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Anime"
  },
  {
    "id": "1XIAvAzS3VWXgK26DRwefgZbYdfG2Gfp1",
    "type": "file",
    "title": "ONE.PIECE.S02E05.WAX.ON.WAX.OFF.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1XIAvAzS3VWXgK26DRwefgZbYdfG2Gfp1",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/blWCPEqDGLBuLB9u89CxP9ORQP4.jpg",
    "backdrop": null,
    "displayTitle": "One Piece",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Anime"
  },
  {
    "id": "1GRZagfufIqNzlHrE9H3uyrikkhOTAVRU",
    "type": "file",
    "title": "ONE.PIECE.S02E05.WAX.ON.WAX.OFF.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com (1).mkv",
    "url": "https://drive.google.com/file/d/1GRZagfufIqNzlHrE9H3uyrikkhOTAVRU/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/blWCPEqDGLBuLB9u89CxP9ORQP4.jpg",
    "backdrop": null,
    "displayTitle": "One Piece",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Anime"
  },
  {
    "id": "1N7zsEWs2JpKMCsGAvla7dUNSLyu93yfO",
    "type": "file",
    "title": "ONE.PIECE.S02E05.WAX.ON.WAX.OFF.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1N7zsEWs2JpKMCsGAvla7dUNSLyu93yfO/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/blWCPEqDGLBuLB9u89CxP9ORQP4.jpg",
    "backdrop": null,
    "displayTitle": "One Piece",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Anime"
  },
  {
    "id": "1uSDJQNMhj5O2MTwG19DEQx9wumbOB-X_",
    "type": "file",
    "title": "ONE.PIECE.S02E05.WAX.ON.WAX.OFF.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com (1)",
    "url": "https://drive.google.com/drive/folders/1uSDJQNMhj5O2MTwG19DEQx9wumbOB-X_",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/blWCPEqDGLBuLB9u89CxP9ORQP4.jpg",
    "backdrop": null,
    "displayTitle": "One Piece",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Anime"
  },
  {
    "id": "1HOrDpwsb4RMUM6wrNYl-iH9Jm5_LfCPG",
    "type": "file",
    "title": "ONE.PIECE.S02E04.BIG.TROUBLE.IN.LITTLE.GARDEN.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1HOrDpwsb4RMUM6wrNYl-iH9Jm5_LfCPG",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/blWCPEqDGLBuLB9u89CxP9ORQP4.jpg",
    "backdrop": null,
    "displayTitle": "One Piece",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Anime"
  },
  {
    "id": "1n9PIqcYkjlUbEfX4mV7ApZqg0Sg3piCD",
    "type": "file",
    "title": "ONE.PIECE.S02E04.BIG.TROUBLE.IN.LITTLE.GARDEN.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1n9PIqcYkjlUbEfX4mV7ApZqg0Sg3piCD/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/blWCPEqDGLBuLB9u89CxP9ORQP4.jpg",
    "backdrop": null,
    "displayTitle": "One Piece",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Anime"
  },
  {
    "id": "12ZP_t8pd4tB2n2npsDrEstCkdcPXT7iE",
    "type": "file",
    "title": "One.Battle.After.Another.2025.1080p.AMZN.WEB-DL.English.DDP5.1.H.264-4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/12ZP_t8pd4tB2n2npsDrEstCkdcPXT7iE",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/lbBWwxBht4JFP5PsuJ5onpMqugW.jpg",
    "backdrop": null,
    "displayTitle": "One Battle After Another",
    "overview": "",
    "releaseDate": "2025-01-01",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1HLmjB6p4jJ0him8U5ijcyE1uzn9zUaPB",
    "type": "file",
    "title": "One.Battle.After.Another.2025.1080p.AMZN.WEB-DL.English.DDP5.1.H.264-4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1HLmjB6p4jJ0him8U5ijcyE1uzn9zUaPB/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/lbBWwxBht4JFP5PsuJ5onpMqugW.jpg",
    "backdrop": null,
    "displayTitle": "One Battle After Another",
    "overview": "",
    "releaseDate": "2025-01-01",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1zIhH_nziWiBLB5FKRi8tgnYPk3TDuNc6",
    "type": "file",
    "title": "No Other Choice 2025 1080p WEB-DL Korean AAC2.0 x264 - 4kHDHub.com",
    "url": "https://drive.google.com/drive/folders/1zIhH_nziWiBLB5FKRi8tgnYPk3TDuNc6",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/sBpxTGLzKnvPSVtL5yQYpSxvKEb.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1ktHy4yBupG3JzYoFsQ8DFoqZh4.jpg",
    "displayTitle": "No Other Choice",
    "overview": "After being laid off and humiliated by a ruthless job market, a veteran paper mill manager descends into violence in a desperate bid to reclaim his dignity.",
    "releaseDate": "2025-09-24",
    "rating": 7.5,
    "genre": "Movies"
  },
  {
    "id": "1hmAkmalBIyxNBzayalZFv7wzPd2WTVmH",
    "type": "file",
    "title": "No Other Choice 2025 1080p WEB-DL Korean AAC2.0 x264 - 4kHDHub.com (1).mkv",
    "url": "https://drive.google.com/file/d/1hmAkmalBIyxNBzayalZFv7wzPd2WTVmH/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/sBpxTGLzKnvPSVtL5yQYpSxvKEb.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1ktHy4yBupG3JzYoFsQ8DFoqZh4.jpg",
    "displayTitle": "No Other Choice",
    "overview": "After being laid off and humiliated by a ruthless job market, a veteran paper mill manager descends into violence in a desperate bid to reclaim his dignity.",
    "releaseDate": "2025-09-24",
    "rating": 7.5,
    "genre": "Movies"
  },
  {
    "id": "110F12W-zQtqhivTqeKt4Uj34MxsHoTii",
    "type": "file",
    "title": "No Other Choice 2025 1080p WEB-DL Korean AAC2.0 x264 - 4kHDHub.com.mkv",
    "url": "https://drive.google.com/file/d/110F12W-zQtqhivTqeKt4Uj34MxsHoTii/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/sBpxTGLzKnvPSVtL5yQYpSxvKEb.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1ktHy4yBupG3JzYoFsQ8DFoqZh4.jpg",
    "displayTitle": "No Other Choice",
    "overview": "After being laid off and humiliated by a ruthless job market, a veteran paper mill manager descends into violence in a desperate bid to reclaim his dignity.",
    "releaseDate": "2025-09-24",
    "rating": 7.5,
    "genre": "Movies"
  },
  {
    "id": "1LVfqtKKdYAZJeb89-I-iv4s4TqQ5tEZj",
    "type": "file",
    "title": "No Other Choice 2025 1080p WEB-DL Korean AAC2.0 x264 - 4kHDHub.com (1)",
    "url": "https://drive.google.com/drive/folders/1LVfqtKKdYAZJeb89-I-iv4s4TqQ5tEZj",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/sBpxTGLzKnvPSVtL5yQYpSxvKEb.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1ktHy4yBupG3JzYoFsQ8DFoqZh4.jpg",
    "displayTitle": "No Other Choice",
    "overview": "After being laid off and humiliated by a ruthless job market, a veteran paper mill manager descends into violence in a desperate bid to reclaim his dignity.",
    "releaseDate": "2025-09-24",
    "rating": 7.5,
    "genre": "Movies"
  },
  {
    "id": "12ApdHeMynDxmqoXTm91fIXLMF3k7Awjl",
    "type": "file",
    "title": "Monarch.Legacy.of.Monsters.S02E02.Resonance.1080p.ATVP.WEB-DL.DDP5.1.Atmos.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/12ApdHeMynDxmqoXTm91fIXLMF3k7Awjl",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/7LBbaEaLSbqdviBYaSS1rRPMnrs.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/n5FGEUmId87nZAdFiOFmCKXynmT.jpg",
    "displayTitle": "Monarch: Legacy of Monsters",
    "overview": "After surviving Godzilla's attack on San Francisco, Cate is shaken yet again by a shocking secret. Amid monstrous threats, she embarks on a globetrotting adventure to learn the truth about her family—and the mysterious organization known as Monarch.",
    "releaseDate": "2023-11-16",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1Ix_VwVZ64KSucjbb2Rnmd-HXOIVGf4fO",
    "type": "file",
    "title": "Monarch.Legacy.of.Monsters.S02E02.Resonance.1080p.ATVP.WEB-DL.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1Ix_VwVZ64KSucjbb2Rnmd-HXOIVGf4fO/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/7LBbaEaLSbqdviBYaSS1rRPMnrs.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/n5FGEUmId87nZAdFiOFmCKXynmT.jpg",
    "displayTitle": "Monarch: Legacy of Monsters",
    "overview": "After surviving Godzilla's attack on San Francisco, Cate is shaken yet again by a shocking secret. Amid monstrous threats, she embarks on a globetrotting adventure to learn the truth about her family—and the mysterious organization known as Monarch.",
    "releaseDate": "2023-11-16",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1c88L9fuEZnFWS_ZTYXioT_8VbUrKy55x",
    "type": "file",
    "title": "Monarch.Legacy.of.Monsters.S02E01.Cause.and.Effect.1080p.ATVP.WEB-DL.DDP5.1.Atmos.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1c88L9fuEZnFWS_ZTYXioT_8VbUrKy55x",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/7LBbaEaLSbqdviBYaSS1rRPMnrs.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/n5FGEUmId87nZAdFiOFmCKXynmT.jpg",
    "displayTitle": "Monarch: Legacy of Monsters",
    "overview": "After surviving Godzilla's attack on San Francisco, Cate is shaken yet again by a shocking secret. Amid monstrous threats, she embarks on a globetrotting adventure to learn the truth about her family—and the mysterious organization known as Monarch.",
    "releaseDate": "2023-11-16",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1i1rzGCcqAT6CYE-1N8W8_Dz3AnWKm7p6",
    "type": "file",
    "title": "Monarch.Legacy.of.Monsters.S02E01.Cause.and.Effect.1080p.ATVP.WEB-DL.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1i1rzGCcqAT6CYE-1N8W8_Dz3AnWKm7p6/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/7LBbaEaLSbqdviBYaSS1rRPMnrs.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/n5FGEUmId87nZAdFiOFmCKXynmT.jpg",
    "displayTitle": "Monarch: Legacy of Monsters",
    "overview": "After surviving Godzilla's attack on San Francisco, Cate is shaken yet again by a shocking secret. Amid monstrous threats, she embarks on a globetrotting adventure to learn the truth about her family—and the mysterious organization known as Monarch.",
    "releaseDate": "2023-11-16",
    "rating": 7.7,
    "genre": "TV Series"
  },
  {
    "id": "1aiBSMpHGcrL2z0JXDgARQO1P2puIiHli",
    "type": "file",
    "title": "Maranamass.2025.1080p.SLiV.WEB-DL.Hindi.DDP5.1-Multi.DDP5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1aiBSMpHGcrL2z0JXDgARQO1P2puIiHli",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/erU6DGyYGEFrnE4reiGX3pytU2e.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/hzUZ7MQjLhI3ucx33gPSgV9mMW1.jpg",
    "displayTitle": "Maranamass",
    "overview": "An unlikely group of people become trapped on a bus with a man they do not realise is the serial killer terrorising their community.",
    "releaseDate": "2025-04-10",
    "rating": 5.9,
    "genre": "Movies"
  },
  {
    "id": "1sdelp7wKkybKzajIeiATSZlzxCKi3aO5",
    "type": "file",
    "title": "Maranamass.2025.1080p.SLiV.WEB-DL.Hindi.DDP5.1-Multi.DDP5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1sdelp7wKkybKzajIeiATSZlzxCKi3aO5/view?usp=drivesdk",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/erU6DGyYGEFrnE4reiGX3pytU2e.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/hzUZ7MQjLhI3ucx33gPSgV9mMW1.jpg",
    "displayTitle": "Maranamass",
    "overview": "An unlikely group of people become trapped on a bus with a man they do not realise is the serial killer terrorising their community.",
    "releaseDate": "2025-04-10",
    "rating": 5.9,
    "genre": "Movies"
  },
  {
    "id": "1iEf_rnpE1UExP9IERcLIeupAqTcgAgOd",
    "type": "file",
    "title": "Manjummel.Boys.2024.1080p.WEB-DL.HIN-MAL.DDP5.1.Atmos.H.264-HDHub4u.Tv",
    "url": "https://drive.google.com/drive/folders/1iEf_rnpE1UExP9IERcLIeupAqTcgAgOd",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/bswrtewwthpsh6nABiqKevU4UBI.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/zGsHpuMN412VyzJZZnQeq4lMdjF.jpg",
    "displayTitle": "Manjummel Boys",
    "overview": "A carefree vacation turns into a desperate race against time when a group of lifelong friends must unite to save one of their own from a notoriously perilous, uncharted abyss deep within the Guna Caves.",
    "releaseDate": "2024-02-22",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "19rkJW6jekU9y4S5sbYaj-BXhSq5ri0Gh",
    "type": "file",
    "title": "Manjummel.Boys.2024.1080p.WEB-DL.HIN-MAL.DDP5.1.Atmos.H.264-HDHub4u.Tv.mkv",
    "url": "https://drive.google.com/file/d/19rkJW6jekU9y4S5sbYaj-BXhSq5ri0Gh/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/bswrtewwthpsh6nABiqKevU4UBI.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/zGsHpuMN412VyzJZZnQeq4lMdjF.jpg",
    "displayTitle": "Manjummel Boys",
    "overview": "A carefree vacation turns into a desperate race against time when a group of lifelong friends must unite to save one of their own from a notoriously perilous, uncharted abyss deep within the Guna Caves.",
    "releaseDate": "2024-02-22",
    "rating": 7.8,
    "genre": "Movies"
  },
  {
    "id": "1psVmh5268suINxdJ66hzcYqTdpRGr-lz",
    "type": "file",
    "title": "Mahavatar.Narsimha.2025.1080p.NF.WEB-DL.MULTi.DDP5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1psVmh5268suINxdJ66hzcYqTdpRGr-lz",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/wfGTnnP35bWCd8iOtmKa2Hy7MAQ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/xFjk2l1SGgvrMYlFIHGiP7BfvEY.jpg",
    "displayTitle": "Mahavatar Narsimha",
    "overview": "Tyrannical demon Hiranyakashyap challenges Vishnu, proclaiming himself a god. However, his son Prahlad remains devoted to Vishnu, who appears as Narsimha to defeat the demon.",
    "releaseDate": "2025-07-25",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1Buu46kkT4XKQbBCOMcVhPDzpIDIWhogc",
    "type": "file",
    "title": "Mahavatar.Narsimha.2025.1080p.NF.WEB-DL.MULTi.DDP5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1Buu46kkT4XKQbBCOMcVhPDzpIDIWhogc/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/wfGTnnP35bWCd8iOtmKa2Hy7MAQ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/xFjk2l1SGgvrMYlFIHGiP7BfvEY.jpg",
    "displayTitle": "Mahavatar Narsimha",
    "overview": "Tyrannical demon Hiranyakashyap challenges Vishnu, proclaiming himself a god. However, his son Prahlad remains devoted to Vishnu, who appears as Narsimha to defeat the demon.",
    "releaseDate": "2025-07-25",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1A8FkaulQzTyDmectRU3Ih5Ipoi0yjC2Z",
    "type": "file",
    "title": "Madharaasi.2025.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1A8FkaulQzTyDmectRU3Ih5Ipoi0yjC2Z",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/dw3Dllz1gV7186m7clqNDnI9R28.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/nmPzYjRPAd3iVOgrLXlvh6HuvRN.jpg",
    "displayTitle": "Madharaasi",
    "overview": "A man with a psychological disorder overcomes trauma and confronts his nemesis in a fast-paced action film with romance and unique elements, exploring themes of resilience and redemption.",
    "releaseDate": "2025-09-04",
    "rating": 6.8,
    "genre": "Movies"
  },
  {
    "id": "1cofeI3Iry5Bcxrf1IVSX9OD6lNCMUESS",
    "type": "file",
    "title": "Madharaasi.2025.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1cofeI3Iry5Bcxrf1IVSX9OD6lNCMUESS/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/dw3Dllz1gV7186m7clqNDnI9R28.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/nmPzYjRPAd3iVOgrLXlvh6HuvRN.jpg",
    "displayTitle": "Madharaasi",
    "overview": "A man with a psychological disorder overcomes trauma and confronts his nemesis in a fast-paced action film with romance and unique elements, exploring themes of resilience and redemption.",
    "releaseDate": "2025-09-04",
    "rating": 6.8,
    "genre": "Movies"
  },
  {
    "id": "1H13gZcVqUyJXI4R9daHe9JvtZUS9PadK",
    "type": "file",
    "title": "Maamla.Legal.Hai.S02.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1H13gZcVqUyJXI4R9daHe9JvtZUS9PadK",
    "color": "bg-[#bde0fe]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "Maamla Legal Hai S02 5 1 Esub -Hdhub4u Ms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1Q3t88Jqw2kCcKsIJ5gaOZGoO1df7YeCW",
    "type": "file",
    "title": "Lokah.Chapter.1-Chandra.2025.720p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1Q3t88Jqw2kCcKsIJ5gaOZGoO1df7YeCW",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/nRn6is4m5sikO1rSoCoRT2rYtXB.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tkRZ8BpIlvQIFBQWwEHuAlxczyb.jpg",
    "displayTitle": "Lokah Chapter 1: Chandra",
    "overview": "The story follows Chandra, a mysterious, goth-influenced woman who has just moved to Bangalore and begins working night shifts at a café. Across the road from her apartment live Sunny and Venu, two aimless bachelors. Sunny becomes infatuated with Chandra, observing her odd routines, strange visitors, and reclusive nature. Their dynamic changes when Sunny gets a glimpse of Chandra in her act.",
    "releaseDate": "2025-08-28",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "18ssUG2e9-sZrNqGI2ICKPI1aFvjy86xo",
    "type": "file",
    "title": "Lokah.Chapter.1-Chandra.2025.720p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/18ssUG2e9-sZrNqGI2ICKPI1aFvjy86xo/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/nRn6is4m5sikO1rSoCoRT2rYtXB.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tkRZ8BpIlvQIFBQWwEHuAlxczyb.jpg",
    "displayTitle": "Lokah Chapter 1: Chandra",
    "overview": "The story follows Chandra, a mysterious, goth-influenced woman who has just moved to Bangalore and begins working night shifts at a café. Across the road from her apartment live Sunny and Venu, two aimless bachelors. Sunny becomes infatuated with Chandra, observing her odd routines, strange visitors, and reclusive nature. Their dynamic changes when Sunny gets a glimpse of Chandra in her act.",
    "releaseDate": "2025-08-28",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1tiXI9qZHyYOuS29KVfAjnb-wn-br7tzo",
    "type": "file",
    "title": "Lokah.Chapter.1-Chandra.2025.4K-2160p.SDR.HS.WEB-DL.Multi.DDP5.1.ESub.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1tiXI9qZHyYOuS29KVfAjnb-wn-br7tzo",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/nRn6is4m5sikO1rSoCoRT2rYtXB.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tkRZ8BpIlvQIFBQWwEHuAlxczyb.jpg",
    "displayTitle": "Lokah Chapter 1: Chandra",
    "overview": "The story follows Chandra, a mysterious, goth-influenced woman who has just moved to Bangalore and begins working night shifts at a café. Across the road from her apartment live Sunny and Venu, two aimless bachelors. Sunny becomes infatuated with Chandra, observing her odd routines, strange visitors, and reclusive nature. Their dynamic changes when Sunny gets a glimpse of Chandra in her act.",
    "releaseDate": "2025-08-28",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1OtXmYVRxRA1mXFkN2H6U3N7hxkakHYvN",
    "type": "file",
    "title": "Lokah.Chapter.1-Chandra.2025.4K-2160p.SDR.HS.WEB-DL.Multi.DDP5.1.ESub.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1OtXmYVRxRA1mXFkN2H6U3N7hxkakHYvN/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/nRn6is4m5sikO1rSoCoRT2rYtXB.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tkRZ8BpIlvQIFBQWwEHuAlxczyb.jpg",
    "displayTitle": "Lokah Chapter 1: Chandra",
    "overview": "The story follows Chandra, a mysterious, goth-influenced woman who has just moved to Bangalore and begins working night shifts at a café. Across the road from her apartment live Sunny and Venu, two aimless bachelors. Sunny becomes infatuated with Chandra, observing her odd routines, strange visitors, and reclusive nature. Their dynamic changes when Sunny gets a glimpse of Chandra in her act.",
    "releaseDate": "2025-08-28",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1W1KXAZeayfAmJ1g4JZeM4VdRrMFOGQot",
    "type": "file",
    "title": "Lokah.Chapter.1-Chandra.2025.1080p.10Bit.HEVC.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1W1KXAZeayfAmJ1g4JZeM4VdRrMFOGQot",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/nRn6is4m5sikO1rSoCoRT2rYtXB.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tkRZ8BpIlvQIFBQWwEHuAlxczyb.jpg",
    "displayTitle": "Lokah Chapter 1: Chandra",
    "overview": "The story follows Chandra, a mysterious, goth-influenced woman who has just moved to Bangalore and begins working night shifts at a café. Across the road from her apartment live Sunny and Venu, two aimless bachelors. Sunny becomes infatuated with Chandra, observing her odd routines, strange visitors, and reclusive nature. Their dynamic changes when Sunny gets a glimpse of Chandra in her act.",
    "releaseDate": "2025-08-28",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1czsbCaqmeyjov2mp8w8sWOCq9aKeeGK9",
    "type": "file",
    "title": "Lokah.Chapter.1-Chandra.2025.1080p.10Bit.HEVC.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1czsbCaqmeyjov2mp8w8sWOCq9aKeeGK9/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/nRn6is4m5sikO1rSoCoRT2rYtXB.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tkRZ8BpIlvQIFBQWwEHuAlxczyb.jpg",
    "displayTitle": "Lokah Chapter 1: Chandra",
    "overview": "The story follows Chandra, a mysterious, goth-influenced woman who has just moved to Bangalore and begins working night shifts at a café. Across the road from her apartment live Sunny and Venu, two aimless bachelors. Sunny becomes infatuated with Chandra, observing her odd routines, strange visitors, and reclusive nature. Their dynamic changes when Sunny gets a glimpse of Chandra in her act.",
    "releaseDate": "2025-08-28",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1FI95SYUd4s86UyjPgTcXr1SJWGzJF2f0",
    "type": "file",
    "title": "Kurukshetra.S01.PART-2.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1FI95SYUd4s86UyjPgTcXr1SJWGzJF2f0",
    "color": "bg-[#a2d2ff]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "Kurukshetra S01 Part-2 5 1 Esub -Hdhub4u Ms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1LK-zIKCMrNaerAZVdr87ilPDX60lJakp",
    "type": "file",
    "title": "Kurukshetra.S01-P1.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1LK-zIKCMrNaerAZVdr87ilPDX60lJakp",
    "color": "bg-[#bde0fe]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "Kurukshetra S01-p1 5 1 Esub -Hdhub4u Ms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1OcBJWoaYZOtRwgLStbz4rgSZwBKi6MYb",
    "type": "file",
    "title": "Kennedy.2023.4K-2160p.SDR.LBXD.WEB-DL.Hindi.AAC5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1OcBJWoaYZOtRwgLStbz4rgSZwBKi6MYb",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/oi8PrMckw1zOrkfVxwo0o6h7I27.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/AspsIxsgWYlV2hL2WD2FHQo9eVe.jpg",
    "displayTitle": "Kennedy",
    "overview": "An insomniac former cop, Kennedy has been presumed dead for years. Yet, in secret, he continues to serve a corrupt system while seeking redemption. Halfway between thriller and film noir, Kennedy chronicles a violent and bloody vendetta in the dark streets of Mumbai. At the rate of the murders, Kennedy's character reveals itself more and more and sinks into a spiral that seems to have no way out.",
    "releaseDate": "2023-05-24",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1HhgpIAjgBVN6s1nHXgWmpSRIcQb9cG-J",
    "type": "file",
    "title": "Kennedy.2023.4K-2160p.SDR.LBXD.WEB-DL.Hindi.AAC5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1HhgpIAjgBVN6s1nHXgWmpSRIcQb9cG-J/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/oi8PrMckw1zOrkfVxwo0o6h7I27.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/AspsIxsgWYlV2hL2WD2FHQo9eVe.jpg",
    "displayTitle": "Kennedy",
    "overview": "An insomniac former cop, Kennedy has been presumed dead for years. Yet, in secret, he continues to serve a corrupt system while seeking redemption. Halfway between thriller and film noir, Kennedy chronicles a violent and bloody vendetta in the dark streets of Mumbai. At the rate of the murders, Kennedy's character reveals itself more and more and sinks into a spiral that seems to have no way out.",
    "releaseDate": "2023-05-24",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1_oLPlI26jSXgWS-vrha_gNiXMTCUa1He",
    "type": "file",
    "title": "Kalamkaval.2025.1080p.DS4K.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1_oLPlI26jSXgWS-vrha_gNiXMTCUa1He",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/5vdogNH72GrriiZ45H8U7CPWGfO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/iF0gpj1HFRCi7VcWnJTg90ApYBW.jpg",
    "displayTitle": "Kalamkaval",
    "overview": "Early 2010s. A routine Kerala Police inquiry in the quiet village of Kottayikonam takes an unexpected turn when a trail of seemingly minor clues unravels into a string of disturbing cases. The investigation soon crosses into Tamil Nadu, revealing unsolved mysteries that have lingered for years.",
    "releaseDate": "2025-12-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "1qtTTZCkGQyHRczgqMJMaTdeCS3_ibt1F",
    "type": "file",
    "title": "Kalamkaval.2025.1080p.DS4K.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1qtTTZCkGQyHRczgqMJMaTdeCS3_ibt1F/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/5vdogNH72GrriiZ45H8U7CPWGfO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/iF0gpj1HFRCi7VcWnJTg90ApYBW.jpg",
    "displayTitle": "Kalamkaval",
    "overview": "Early 2010s. A routine Kerala Police inquiry in the quiet village of Kottayikonam takes an unexpected turn when a trail of seemingly minor clues unravels into a string of disturbing cases. The investigation soon crosses into Tamil Nadu, revealing unsolved mysteries that have lingered for years.",
    "releaseDate": "2025-12-05",
    "rating": 6.2,
    "genre": "Movies"
  },
  {
    "id": "17Q7VysJjT9vHiAzxiAltqFqk7ySDqJaV",
    "type": "file",
    "title": "Jolly.LLB-3.2025.DS4K.1080p.WEB-DL.DDP5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/17Q7VysJjT9vHiAzxiAltqFqk7ySDqJaV",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/bwRoU9p5GvjxgPfmIgsfcJ4ydng.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gC1kJpDPtaogbq7N543si20jC0w.jpg",
    "displayTitle": "Jolly LLB 3",
    "overview": "The third part of the Jolly LLB trilogy brings back Jagdish Tyagi and Jagdishwar Mishra for the biggest face-off as penurious widow Janki Devi Solanki awaits justice against business tycoon Haribhai Khaitan in a satire on the judiciary, justice and the gulf between the privileged and the people on the other side of the spectrum.",
    "releaseDate": "2025-09-19",
    "rating": 6.5,
    "genre": "Movies"
  },
  {
    "id": "1GxWE6KWoS1X321ifLx911_1gIJGxLm3q",
    "type": "file",
    "title": "Jolly.LLB-3.2025.DS4K.1080p.WEB-DL.DDP5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1GxWE6KWoS1X321ifLx911_1gIJGxLm3q/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/bwRoU9p5GvjxgPfmIgsfcJ4ydng.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gC1kJpDPtaogbq7N543si20jC0w.jpg",
    "displayTitle": "Jolly LLB 3",
    "overview": "The third part of the Jolly LLB trilogy brings back Jagdish Tyagi and Jagdishwar Mishra for the biggest face-off as penurious widow Janki Devi Solanki awaits justice against business tycoon Haribhai Khaitan in a satire on the judiciary, justice and the gulf between the privileged and the people on the other side of the spectrum.",
    "releaseDate": "2025-09-19",
    "rating": 6.5,
    "genre": "Movies"
  },
  {
    "id": "1zyKdPixVwd0jDegdE-aZGzGdaav2DofZ",
    "type": "file",
    "title": "Jana.Nayagan.2026.TAMiL.480p.WEB-LEAK.2.0.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1zyKdPixVwd0jDegdE-aZGzGdaav2DofZ",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/jt8pfSIdi47YpFMMWVRr8w5u2S0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/v3lNH2gCojWYXVuXcT9FZLBxcSq.jpg",
    "displayTitle": "Jana Nayagan",
    "overview": "A clash of ideologies. One stands for the people, the other feeds on control. Their paths collided once before. Years later, a child’s silent fear ignites the past, drawing a former police officer into a battle far bigger than personal revenge.",
    "releaseDate": "2026-07-22",
    "rating": 4.7,
    "genre": "Movies"
  },
  {
    "id": "1HLoQQUboKNy0Z043Dvm8hoqyQXMsWIsP",
    "type": "file",
    "title": "Jana.Nayagan.2026.TAMiL.480p.WEB-LEAK.2.0.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1HLoQQUboKNy0Z043Dvm8hoqyQXMsWIsP/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/jt8pfSIdi47YpFMMWVRr8w5u2S0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/v3lNH2gCojWYXVuXcT9FZLBxcSq.jpg",
    "displayTitle": "Jana Nayagan",
    "overview": "A clash of ideologies. One stands for the people, the other feeds on control. Their paths collided once before. Years later, a child’s silent fear ignites the past, drawing a former police officer into a battle far bigger than personal revenge.",
    "releaseDate": "2026-07-22",
    "rating": 4.7,
    "genre": "Movies"
  },
  {
    "id": "1wmaMVSwCyUER0okPlFfRI4iB7LcePW3C",
    "type": "file",
    "title": "Jana.Nayagan.2026.TAMiL.1080p.HQ.WEB-LEAK.DD2.0.x264-HDHub4u.Ms-13GB",
    "url": "https://drive.google.com/drive/folders/1wmaMVSwCyUER0okPlFfRI4iB7LcePW3C",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/jt8pfSIdi47YpFMMWVRr8w5u2S0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/v3lNH2gCojWYXVuXcT9FZLBxcSq.jpg",
    "displayTitle": "Jana Nayagan",
    "overview": "A clash of ideologies. One stands for the people, the other feeds on control. Their paths collided once before. Years later, a child’s silent fear ignites the past, drawing a former police officer into a battle far bigger than personal revenge.",
    "releaseDate": "2026-07-22",
    "rating": 4.7,
    "genre": "Movies"
  },
  {
    "id": "1YF2yxJntK11T7-1K9uyARS97WfHyQDha",
    "type": "file",
    "title": "Jana.Nayagan.2026.TAMiL.1080p.HQ.WEB-LEAK.DD2.0.x264-HDHub4u.Ms-13GB.mkv",
    "url": "https://drive.google.com/file/d/1YF2yxJntK11T7-1K9uyARS97WfHyQDha/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/jt8pfSIdi47YpFMMWVRr8w5u2S0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/v3lNH2gCojWYXVuXcT9FZLBxcSq.jpg",
    "displayTitle": "Jana Nayagan",
    "overview": "A clash of ideologies. One stands for the people, the other feeds on control. Their paths collided once before. Years later, a child’s silent fear ignites the past, drawing a former police officer into a battle far bigger than personal revenge.",
    "releaseDate": "2026-07-22",
    "rating": 4.7,
    "genre": "Movies"
  },
  {
    "id": "1w1rpDLpf0HjYuQ6q6HG6fKnTQ17UXlsJ",
    "type": "file",
    "title": "IT.Welcome.to.Derry.S01E03.720p.WEB-DL.Hindi.2.0-English.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1w1rpDLpf0HjYuQ6q6HG6fKnTQ17UXlsJ",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "1MjMKMp8sorOmnCXT-rG71TX6g-bPhuoK",
    "type": "file",
    "title": "IT.Welcome.to.Derry.S01E03.720p.WEB-DL.Hindi.2.0-English.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1MjMKMp8sorOmnCXT-rG71TX6g-bPhuoK/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "1eF9Z2nSD2ggcvMXw_TgRgt9bJngFZGBg",
    "type": "file",
    "title": "IT Welcome to Derry S01E01 2160p CRAV 10bit WEB-DL SDR HEVC [Hindi DDP 2.0 + English DDPA 5.1] H.265 (PFix-Ionicboy)",
    "url": "https://drive.google.com/drive/folders/1eF9Z2nSD2ggcvMXw_TgRgt9bJngFZGBg",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "134H2dlh8vPIMtP7MZ4paC-kh8NIFUvAZ",
    "type": "file",
    "title": "IT Welcome to Derry S01E01 2160p CRAV 10bit WEB-DL SDR HEVC [Hindi DDP 2.0 + English DDPA 5.1] H.265 (PFix-Ionicboy).mkv",
    "url": "https://drive.google.com/file/d/134H2dlh8vPIMtP7MZ4paC-kh8NIFUvAZ/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "12ueF2Dw4fjnX1L_2O3ZyYD-SjVQ_Z5Yl",
    "type": "file",
    "title": "IT - Welcome to Derry S01E08 2160p HMAX WEB-DL DV HDR 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (NTb-LUMiX)",
    "url": "https://drive.google.com/drive/folders/12ueF2Dw4fjnX1L_2O3ZyYD-SjVQ_Z5Yl",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "1SFHlxx6wD2YQznvB64JuW0fTUNc-K-4U",
    "type": "file",
    "title": "IT - Welcome to Derry S01E08 2160p HMAX WEB-DL DV HDR 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (NTb-LUMiX).mkv",
    "url": "https://drive.google.com/file/d/1SFHlxx6wD2YQznvB64JuW0fTUNc-K-4U/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "1akEXF4wnxcaAW30BihOrWO7GQc2Gy904",
    "type": "file",
    "title": "IT - Welcome to Derry S01E07 2160p HMAX WEB-DL DV HDR 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (NTb-LUMiX)",
    "url": "https://drive.google.com/drive/folders/1akEXF4wnxcaAW30BihOrWO7GQc2Gy904",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "1yB9mZVJ96Tb5ICy0dhGuVkm1Sh9SSph1",
    "type": "file",
    "title": "IT - Welcome to Derry S01E07 2160p HMAX WEB-DL DV HDR 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (NTb-LUMiX).mkv",
    "url": "https://drive.google.com/file/d/1yB9mZVJ96Tb5ICy0dhGuVkm1Sh9SSph1/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "17EK74Rk1xmnBj_22IWZEVB2GnX8ZKKXE",
    "type": "file",
    "title": "IT - Welcome to Derry S01E05 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (PFix-LUMiX)",
    "url": "https://drive.google.com/drive/folders/17EK74Rk1xmnBj_22IWZEVB2GnX8ZKKXE",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "1Cd8FIv21rizZxm-rtsSrQcOjxSJixDFj",
    "type": "file",
    "title": "IT - Welcome to Derry S01E05 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (PFix-LUMiX).mkv",
    "url": "https://drive.google.com/file/d/1Cd8FIv21rizZxm-rtsSrQcOjxSJixDFj/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "140xy3hCDeitDdSxUQ9fPAyi_L0k3mbGM",
    "type": "file",
    "title": "IT - Welcome to Derry S01E04 REPACK 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (PFix-LUMiX)",
    "url": "https://drive.google.com/drive/folders/140xy3hCDeitDdSxUQ9fPAyi_L0k3mbGM",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "11T4k_1SKZIPbf3E6qQ42JQ1EZ5cSCXQ_",
    "type": "file",
    "title": "IT - Welcome to Derry S01E04 REPACK 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (PFix-LUMiX).mkv",
    "url": "https://drive.google.com/file/d/11T4k_1SKZIPbf3E6qQ42JQ1EZ5cSCXQ_/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "16m7wsW1TMBpEd23floL1Q9i1DcNlWym7",
    "type": "file",
    "title": "IT - Welcome to Derry S01E03 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (WADU-LUMiX)",
    "url": "https://drive.google.com/drive/folders/16m7wsW1TMBpEd23floL1Q9i1DcNlWym7",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "1oNPRhhMxpmjql0rbeA5mD2a6GeRTayjd",
    "type": "file",
    "title": "IT - Welcome to Derry S01E03 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (WADU-LUMiX).mkv",
    "url": "https://drive.google.com/file/d/1oNPRhhMxpmjql0rbeA5mD2a6GeRTayjd/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "1V1yTT49CdZzdVtHnGW35GTQp3Ulh3H3-",
    "type": "file",
    "title": "IT - Welcome to Derry S01E02 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (PFix-LUMiX)",
    "url": "https://drive.google.com/drive/folders/1V1yTT49CdZzdVtHnGW35GTQp3Ulh3H3-",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "1qkIuNJpZV7427YtRul4pXRoGy_0lAH8-",
    "type": "file",
    "title": "IT - Welcome to Derry S01E02 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (PFix-LUMiX).mkv",
    "url": "https://drive.google.com/file/d/1qkIuNJpZV7427YtRul4pXRoGy_0lAH8-/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "displayTitle": "IT: Welcome to Derry",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "genre": "TV Series"
  },
  {
    "id": "1QeCp-rgCz5ecP7o07JnsnY6kHavFs-1l",
    "type": "file",
    "title": "Invincible.S04E06.YOU.LOOK.HORRIBLE.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.264-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1QeCp-rgCz5ecP7o07JnsnY6kHavFs-1l",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/4tblBrslcKSifMVZ3TmtT2ukMor.jpg",
    "backdrop": null,
    "displayTitle": "Invincible",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1LfLU7Gnmrm3cbIKq_kvRUPqRHx4kDanH",
    "type": "file",
    "title": "Invincible.S04E06.YOU.LOOK.HORRIBLE.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1LfLU7Gnmrm3cbIKq_kvRUPqRHx4kDanH/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/4tblBrslcKSifMVZ3TmtT2ukMor.jpg",
    "backdrop": null,
    "displayTitle": "Invincible",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "19DgpraHHHzlq1TJsftj3FJPRQo0cGl31",
    "type": "file",
    "title": "Invincible.S04E04.HURM.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.264-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/19DgpraHHHzlq1TJsftj3FJPRQo0cGl31",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/4tblBrslcKSifMVZ3TmtT2ukMor.jpg",
    "backdrop": null,
    "displayTitle": "Invincible",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1pLg4_5H7v6paOQIPKxCf-es700fkSmQk",
    "type": "file",
    "title": "Invincible.S04E04.HURM.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1pLg4_5H7v6paOQIPKxCf-es700fkSmQk/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/4tblBrslcKSifMVZ3TmtT2ukMor.jpg",
    "backdrop": null,
    "displayTitle": "Invincible",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1CwslLelSVcXs9eJE32XrVlTfxq2QDPEe",
    "type": "file",
    "title": "Invincible.S04E03.I.GOTTA.GET.SOME.AIR.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1CwslLelSVcXs9eJE32XrVlTfxq2QDPEe",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/4tblBrslcKSifMVZ3TmtT2ukMor.jpg",
    "backdrop": null,
    "displayTitle": "Invincible",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1v2Os7qp1wI93kj4DLVQQTuIy9YcNRf2w",
    "type": "file",
    "title": "Invincible.S04E03.I.GOTTA.GET.SOME.AIR.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1v2Os7qp1wI93kj4DLVQQTuIy9YcNRf2w/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/4tblBrslcKSifMVZ3TmtT2ukMor.jpg",
    "backdrop": null,
    "displayTitle": "Invincible",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1kIpKAEqNqlIchzrDBEnJxPET6FWbcLNv",
    "type": "file",
    "title": "Invincible.S04E02.ILL.GIVE.YOU.THE.GRAND.TOUR.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1kIpKAEqNqlIchzrDBEnJxPET6FWbcLNv",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/4tblBrslcKSifMVZ3TmtT2ukMor.jpg",
    "backdrop": null,
    "displayTitle": "Invincible",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1q1plkqAbHQt7x494rqQNTFRVjIVnSLJh",
    "type": "file",
    "title": "Invincible.S04E02.ILL.GIVE.YOU.THE.GRAND.TOUR.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1q1plkqAbHQt7x494rqQNTFRVjIVnSLJh/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/4tblBrslcKSifMVZ3TmtT2ukMor.jpg",
    "backdrop": null,
    "displayTitle": "Invincible",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1TxosnCyukV4WtnNoc0Ld0dYPst6R2YY6",
    "type": "file",
    "title": "Invincible.S04E01.MAKING.THE.WORLD.A.BETTER.PLACE.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1TxosnCyukV4WtnNoc0Ld0dYPst6R2YY6",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/4tblBrslcKSifMVZ3TmtT2ukMor.jpg",
    "backdrop": null,
    "displayTitle": "Invincible",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1c1iiGb17jCX1hh2oVX0YXY7WNDTo_I9l",
    "type": "file",
    "title": "Invincible.S04E01.MAKING.THE.WORLD.A.BETTER.PLACE.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1c1iiGb17jCX1hh2oVX0YXY7WNDTo_I9l/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/4tblBrslcKSifMVZ3TmtT2ukMor.jpg",
    "backdrop": null,
    "displayTitle": "Invincible",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1YRDhMnWa0MeJ6eGawiJFGKHuM9NXipeL",
    "type": "file",
    "title": "Ikkis.2026.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1YRDhMnWa0MeJ6eGawiJFGKHuM9NXipeL",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/dtdZ6QhcPyxGhpwamo8W8Yeiguh.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/wbhoYwvqgadchfMgUOfOp87QZDS.jpg",
    "displayTitle": "Ikkis",
    "overview": "Second Lieutenant and India's youngest Param Vir Chakra recipient, Arun Khetarpal, gave his life fighting for his battalion and the country during the 1971 Battle of Basantar. Ikkis also takes a reflective look at the futility of war through the eyes of Khetarpal's father, who visits his ancestral home in Sargodha and Alma Mater for reunion, which now happens to be in post-partition Pakistan, 30 years later.",
    "releaseDate": "2026-01-01",
    "rating": 6.6,
    "genre": "Movies"
  },
  {
    "id": "1naFZI1EUmfE-rPp8eFCRzwNUMv6A_n7d",
    "type": "file",
    "title": "Ikkis.2026.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1naFZI1EUmfE-rPp8eFCRzwNUMv6A_n7d/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/dtdZ6QhcPyxGhpwamo8W8Yeiguh.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/wbhoYwvqgadchfMgUOfOp87QZDS.jpg",
    "displayTitle": "Ikkis",
    "overview": "Second Lieutenant and India's youngest Param Vir Chakra recipient, Arun Khetarpal, gave his life fighting for his battalion and the country during the 1971 Battle of Basantar. Ikkis also takes a reflective look at the futility of war through the eyes of Khetarpal's father, who visits his ancestral home in Sargodha and Alma Mater for reunion, which now happens to be in post-partition Pakistan, 30 years later.",
    "releaseDate": "2026-01-01",
    "rating": 6.6,
    "genre": "Movies"
  },
  {
    "id": "1I8KZntRrMlnQS_bQFomenk7cLvZXGCPg",
    "type": "file",
    "title": "Idli.Kadai.2025.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1I8KZntRrMlnQS_bQFomenk7cLvZXGCPg",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/9ViF6UTWMh14gx77RvFALe5R6AL.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/mXRzeWQXDdfPuT9KckNjSdiWo6Z.jpg",
    "displayTitle": "Idli Kadai",
    "overview": "A simple man's search for success leads him to rediscover his roots.",
    "releaseDate": "2025-10-01",
    "rating": 6.4,
    "genre": "Movies"
  },
  {
    "id": "1d7ugi-Xp3KXnVWvdS5mBmHEo9ngmKkwx",
    "type": "file",
    "title": "Idli.Kadai.2025.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1d7ugi-Xp3KXnVWvdS5mBmHEo9ngmKkwx/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/9ViF6UTWMh14gx77RvFALe5R6AL.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/mXRzeWQXDdfPuT9KckNjSdiWo6Z.jpg",
    "displayTitle": "Idli Kadai",
    "overview": "A simple man's search for success leads him to rediscover his roots.",
    "releaseDate": "2025-10-01",
    "rating": 6.4,
    "genre": "Movies"
  },
  {
    "id": "1SqKfjN10VVjxsGPgWwFcG3s5H9CLwJQd",
    "type": "file",
    "title": "Hridayapoorvam.2025.4K-2160p.SDR.WEB-DL.MULTI.DDP5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1SqKfjN10VVjxsGPgWwFcG3s5H9CLwJQd",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/j6M2odS1RqGEUPKirIvB1VZ9i6Y.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7HATFCB88pCbTyFytbUM48aZtpy.jpg",
    "displayTitle": "Hridayapoorvam",
    "overview": "Sandeep, a middle-aged bachelor who recently got a heart transplant, travels to Pune to attend the engagement of his heart-donor’s daughter, Haritha. Her engagement gets broken and Sandeep injures his back on the same day, forcing him to stay back in Pune for a few weeks, in his heart-donor’s house – who was an adventurous Colonel.",
    "releaseDate": "2025-08-28",
    "rating": 6.6,
    "genre": "Movies"
  },
  {
    "id": "1ceEGAnSC2gT-8tnO-AG6gJYbjVk98tbi",
    "type": "file",
    "title": "Hridayapoorvam.2025.4K-2160p.SDR.WEB-DL.MULTI.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1ceEGAnSC2gT-8tnO-AG6gJYbjVk98tbi/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/j6M2odS1RqGEUPKirIvB1VZ9i6Y.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7HATFCB88pCbTyFytbUM48aZtpy.jpg",
    "displayTitle": "Hridayapoorvam",
    "overview": "Sandeep, a middle-aged bachelor who recently got a heart transplant, travels to Pune to attend the engagement of his heart-donor’s daughter, Haritha. Her engagement gets broken and Sandeep injures his back on the same day, forcing him to stay back in Pune for a few weeks, in his heart-donor’s house – who was an adventurous Colonel.",
    "releaseDate": "2025-08-28",
    "rating": 6.6,
    "genre": "Movies"
  },
  {
    "id": "1X88g9Ga4yag-IVKEAE9QwTWRIayhUQCI",
    "type": "file",
    "title": "Homebound.2025.720p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1X88g9Ga4yag-IVKEAE9QwTWRIayhUQCI",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/vyezjSvSdLO0bvr6jSNuFi6yuiw.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1DBF16ooV12ZjBgy0pNPwyxOOid.jpg",
    "displayTitle": "Homebound",
    "overview": "Two childhood friends from a small North Indian village chase a police job that promises them the dignity they’ve long been denied. But as they inch closer to their dream, mounting desperation threatens the bond that holds them together.",
    "releaseDate": "2025-09-26",
    "rating": 7.7,
    "genre": "Movies"
  },
  {
    "id": "1MTyqcOFg2wkya_A-dBV_e58SkDHXjgh5",
    "type": "file",
    "title": "Homebound.2025.720p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1MTyqcOFg2wkya_A-dBV_e58SkDHXjgh5/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/vyezjSvSdLO0bvr6jSNuFi6yuiw.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1DBF16ooV12ZjBgy0pNPwyxOOid.jpg",
    "displayTitle": "Homebound",
    "overview": "Two childhood friends from a small North Indian village chase a police job that promises them the dignity they’ve long been denied. But as they inch closer to their dream, mounting desperation threatens the bond that holds them together.",
    "releaseDate": "2025-09-26",
    "rating": 7.7,
    "genre": "Movies"
  },
  {
    "id": "1LPJRqK8NPqvzPBHP3Pr9Y4B8FdkZZ4Pr",
    "type": "file",
    "title": "Homebound.2025.4K-2160p.SDR.10Bit.NF.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1LPJRqK8NPqvzPBHP3Pr9Y4B8FdkZZ4Pr",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/vyezjSvSdLO0bvr6jSNuFi6yuiw.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1DBF16ooV12ZjBgy0pNPwyxOOid.jpg",
    "displayTitle": "Homebound",
    "overview": "Two childhood friends from a small North Indian village chase a police job that promises them the dignity they’ve long been denied. But as they inch closer to their dream, mounting desperation threatens the bond that holds them together.",
    "releaseDate": "2025-09-26",
    "rating": 7.7,
    "genre": "Movies"
  },
  {
    "id": "1c_FCRFgMtZOGRMsYK66NLaTRhjru_28_",
    "type": "file",
    "title": "Homebound.2025.4K-2160p.SDR.10Bit.NF.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1c_FCRFgMtZOGRMsYK66NLaTRhjru_28_/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/vyezjSvSdLO0bvr6jSNuFi6yuiw.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1DBF16ooV12ZjBgy0pNPwyxOOid.jpg",
    "displayTitle": "Homebound",
    "overview": "Two childhood friends from a small North Indian village chase a police job that promises them the dignity they’ve long been denied. But as they inch closer to their dream, mounting desperation threatens the bond that holds them together.",
    "releaseDate": "2025-09-26",
    "rating": 7.7,
    "genre": "Movies"
  },
  {
    "id": "1c5Ghnrfo3yfMFdDqfRVDsNzgWa3KaDMw",
    "type": "file",
    "title": "Hamnet.2025.1080p.iT.WEB-DL.English.DDP5.1.Atmos.H.265-4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/1c5Ghnrfo3yfMFdDqfRVDsNzgWa3KaDMw",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/vbeyOZm2bvBXcbgPD3v6o94epPX.jpg",
    "backdrop": null,
    "displayTitle": "Hamnet",
    "overview": "",
    "releaseDate": "2025-01-01",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1VahjeQjLVRQnJONZP8OMs3lw47Ym6rVM",
    "type": "file",
    "title": "Hamnet.2025.1080p.iT.WEB-DL.English.DDP5.1.Atmos.H.265-4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1VahjeQjLVRQnJONZP8OMs3lw47Ym6rVM/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/vbeyOZm2bvBXcbgPD3v6o94epPX.jpg",
    "backdrop": null,
    "displayTitle": "Hamnet",
    "overview": "",
    "releaseDate": "2025-01-01",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "17uJ4s9YYAl-qhFR8Vudmdfxm8wc_JR8g",
    "type": "file",
    "title": "Good.Luck.Have.Fun.Dont.Die.2025.1080p.AMZN.REPACK.WEB-DL.English.DDP.5.1.Atmos.x264-SCOPE",
    "url": "https://drive.google.com/drive/folders/17uJ4s9YYAl-qhFR8Vudmdfxm8wc_JR8g",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/rWcfOdY7TU6lTdazWj0ebDZnAfO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/drRxbu2OHG0DEENptZ8wI5f0uEU.jpg",
    "displayTitle": "Good Luck, Have Fun, Don't Die",
    "overview": "A 'Man from the Future' arrives at an LA diner where he must recruit the precise combination of disgruntled patrons to join him on a one-night quest to save the world from the terminal threat of a rogue artificial intelligence.",
    "releaseDate": "2026-02-13",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "1TjpF8p4CiuctpfsXTyuR1Z8-GdnN17TY",
    "type": "file",
    "title": "Good.Luck.Have.Fun.Dont.Die.2025.1080p.AMZN.REPACK.WEB-DL.English.DDP.5.1.Atmos.x264-SCOPE (1).mkv",
    "url": "https://drive.google.com/file/d/1TjpF8p4CiuctpfsXTyuR1Z8-GdnN17TY/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/rWcfOdY7TU6lTdazWj0ebDZnAfO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/drRxbu2OHG0DEENptZ8wI5f0uEU.jpg",
    "displayTitle": "Good Luck, Have Fun, Don't Die",
    "overview": "A 'Man from the Future' arrives at an LA diner where he must recruit the precise combination of disgruntled patrons to join him on a one-night quest to save the world from the terminal threat of a rogue artificial intelligence.",
    "releaseDate": "2026-02-13",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "1Tv9MiayJqbr8drWeiONGLPys-Sb1NFhO",
    "type": "file",
    "title": "Good.Luck.Have.Fun.Dont.Die.2025.1080p.AMZN.REPACK.WEB-DL.English.DDP.5.1.Atmos.x264-SCOPE.mkv",
    "url": "https://drive.google.com/file/d/1Tv9MiayJqbr8drWeiONGLPys-Sb1NFhO/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/rWcfOdY7TU6lTdazWj0ebDZnAfO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/drRxbu2OHG0DEENptZ8wI5f0uEU.jpg",
    "displayTitle": "Good Luck, Have Fun, Don't Die",
    "overview": "A 'Man from the Future' arrives at an LA diner where he must recruit the precise combination of disgruntled patrons to join him on a one-night quest to save the world from the terminal threat of a rogue artificial intelligence.",
    "releaseDate": "2026-02-13",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "1Gh_aaDxdCXFWTLvxlNW4aAihRDrhvbpx",
    "type": "file",
    "title": "Good.Luck.Have.Fun.Dont.Die.2025.1080p.AMZN.REPACK.WEB-DL.English.DDP.5.1.Atmos.x264-SCOPE (1)",
    "url": "https://drive.google.com/drive/folders/1Gh_aaDxdCXFWTLvxlNW4aAihRDrhvbpx",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/rWcfOdY7TU6lTdazWj0ebDZnAfO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/drRxbu2OHG0DEENptZ8wI5f0uEU.jpg",
    "displayTitle": "Good Luck, Have Fun, Don't Die",
    "overview": "A 'Man from the Future' arrives at an LA diner where he must recruit the precise combination of disgruntled patrons to join him on a one-night quest to save the world from the terminal threat of a rogue artificial intelligence.",
    "releaseDate": "2026-02-13",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "16Ug4UKiC0CBbZe4dWEdallYhwuYZPOUr",
    "type": "file",
    "title": "Goat (2026) 2160p 10bit SDR iTunes WEB-DL HEVC x265 [Hindi AMZN DDP 5.1 640kbps + English DDP Atmos 5.1] ESub-(CR7-4kHdHub)",
    "url": "https://drive.google.com/drive/folders/16Ug4UKiC0CBbZe4dWEdallYhwuYZPOUr",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/wfuqMlaExcoYiUEvKfVpUTt1v4u.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vcM0CWnMGdOo6ty1iyt7zE1jtd6.jpg",
    "displayTitle": "GOAT",
    "overview": "A small goat with big dreams gets a once-in-a-lifetime shot to join the pros and play roarball, a high-intensity, co-ed, full-contact sport dominated by the fastest, fiercest animals in the world.",
    "releaseDate": "2026-02-11",
    "rating": 8,
    "genre": "Movies"
  },
  {
    "id": "18tvztU9HoZa2a0fhRnU_1CHU3PCEtMZx",
    "type": "file",
    "title": "Goat (2026) 2160p 10bit SDR iTunes WEB-DL HEVC x265 [Hindi AMZN DDP 5.1 640kbps + English DDP Atmos 5.1] ESub-(CR7-4kHdHub).mkv",
    "url": "https://drive.google.com/file/d/18tvztU9HoZa2a0fhRnU_1CHU3PCEtMZx/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/wfuqMlaExcoYiUEvKfVpUTt1v4u.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vcM0CWnMGdOo6ty1iyt7zE1jtd6.jpg",
    "displayTitle": "GOAT",
    "overview": "A small goat with big dreams gets a once-in-a-lifetime shot to join the pros and play roarball, a high-intensity, co-ed, full-contact sport dominated by the fastest, fiercest animals in the world.",
    "releaseDate": "2026-02-11",
    "rating": 8,
    "genre": "Movies"
  },
  {
    "id": "1mBEYz4mPU71YuZW83TNHGC4LLLzJ8osz",
    "type": "file",
    "title": "Gen.V.S02E03.2160p.AMZN.WEB-DL.DDP5.1.H.265-4kHdHub.com",
    "url": "https://drive.google.com/drive/folders/1mBEYz4mPU71YuZW83TNHGC4LLLzJ8osz",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/tEv842Nd5uMSavURG4aQO1pNtst.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tldMHeR7UnihV5ffrxxM8cDhbtT.jpg",
    "displayTitle": "Gen V",
    "overview": "At America's only college for superheroes, gifted students put their moral boundaries to the test, competing for the university's top ranking, and a chance to join The Seven, Vought International's elite superhero team. When the school's dark secrets come to light, they must decide what kind of heroes they want to become.",
    "releaseDate": "2023-09-28",
    "rating": 7.6,
    "genre": "TV Series"
  },
  {
    "id": "1zpMc1TpUx6P4vaqQ_uJagFmP704Wx38m",
    "type": "file",
    "title": "Gen.V.S02E03.2160p.AMZN.WEB-DL.DDP5.1.H.265-4kHdHub.com.mkv",
    "url": "https://drive.google.com/file/d/1zpMc1TpUx6P4vaqQ_uJagFmP704Wx38m/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/tEv842Nd5uMSavURG4aQO1pNtst.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tldMHeR7UnihV5ffrxxM8cDhbtT.jpg",
    "displayTitle": "Gen V",
    "overview": "At America's only college for superheroes, gifted students put their moral boundaries to the test, competing for the university's top ranking, and a chance to join The Seven, Vought International's elite superhero team. When the school's dark secrets come to light, they must decide what kind of heroes they want to become.",
    "releaseDate": "2023-09-28",
    "rating": 7.6,
    "genre": "TV Series"
  },
  {
    "id": "1gzgO03ki-qHzAUq0J54sc-0Vun5kKo3V",
    "type": "file",
    "title": "Gen.V.S02E02.2160p.AMZN.WEB-DL.DDP5.1.H.265-4kHdHub.com",
    "url": "https://drive.google.com/drive/folders/1gzgO03ki-qHzAUq0J54sc-0Vun5kKo3V",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/tEv842Nd5uMSavURG4aQO1pNtst.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tldMHeR7UnihV5ffrxxM8cDhbtT.jpg",
    "displayTitle": "Gen V",
    "overview": "At America's only college for superheroes, gifted students put their moral boundaries to the test, competing for the university's top ranking, and a chance to join The Seven, Vought International's elite superhero team. When the school's dark secrets come to light, they must decide what kind of heroes they want to become.",
    "releaseDate": "2023-09-28",
    "rating": 7.6,
    "genre": "TV Series"
  },
  {
    "id": "17ylqjEbJoUQefnZFZnFZkQxB5v9bvR0G",
    "type": "file",
    "title": "Gen.V.S02E02.2160p.AMZN.WEB-DL.DDP5.1.H.265-4kHdHub.com.mkv",
    "url": "https://drive.google.com/file/d/17ylqjEbJoUQefnZFZnFZkQxB5v9bvR0G/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/tEv842Nd5uMSavURG4aQO1pNtst.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tldMHeR7UnihV5ffrxxM8cDhbtT.jpg",
    "displayTitle": "Gen V",
    "overview": "At America's only college for superheroes, gifted students put their moral boundaries to the test, competing for the university's top ranking, and a chance to join The Seven, Vought International's elite superhero team. When the school's dark secrets come to light, they must decide what kind of heroes they want to become.",
    "releaseDate": "2023-09-28",
    "rating": 7.6,
    "genre": "TV Series"
  },
  {
    "id": "1l65LbPVlkRMz3j0cE8H2KRZOgQaIcqv4",
    "type": "file",
    "title": "Gen.V.S02E01.2160p.AMZN.WEB-DL.DDP5.1.H.265-4kHdHub.com",
    "url": "https://drive.google.com/drive/folders/1l65LbPVlkRMz3j0cE8H2KRZOgQaIcqv4",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/tEv842Nd5uMSavURG4aQO1pNtst.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tldMHeR7UnihV5ffrxxM8cDhbtT.jpg",
    "displayTitle": "Gen V",
    "overview": "At America's only college for superheroes, gifted students put their moral boundaries to the test, competing for the university's top ranking, and a chance to join The Seven, Vought International's elite superhero team. When the school's dark secrets come to light, they must decide what kind of heroes they want to become.",
    "releaseDate": "2023-09-28",
    "rating": 7.6,
    "genre": "TV Series"
  },
  {
    "id": "1q8VFcOP9i50Jh7yvgQC2797s-vuQra9P",
    "type": "file",
    "title": "Gen.V.S02E01.2160p.AMZN.WEB-DL.DDP5.1.H.265-4kHdHub.com.mkv",
    "url": "https://drive.google.com/file/d/1q8VFcOP9i50Jh7yvgQC2797s-vuQra9P/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/tEv842Nd5uMSavURG4aQO1pNtst.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tldMHeR7UnihV5ffrxxM8cDhbtT.jpg",
    "displayTitle": "Gen V",
    "overview": "At America's only college for superheroes, gifted students put their moral boundaries to the test, competing for the university's top ranking, and a chance to join The Seven, Vought International's elite superhero team. When the school's dark secrets come to light, they must decide what kind of heroes they want to become.",
    "releaseDate": "2023-09-28",
    "rating": 7.6,
    "genre": "TV Series"
  },
  {
    "id": "1WziG-KNBioTo8Gk7CGRdu-I6CAcs9sZq",
    "type": "file",
    "title": "Frankenstein.2025.1080p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.264-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1WziG-KNBioTo8Gk7CGRdu-I6CAcs9sZq",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/7fsi4J7OFpz9PqGU9oYulVeqSNV.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7toYuoqiJ7FAYd0QEKKeMxFa6I1.jpg",
    "displayTitle": "Frankenstein: The Reborn Cut",
    "overview": "Frankenstein: The Reborn Cut is director Guillermo del Toro's extended version of his 2025 adaptation of *Frankenstein*, centered on a brilliant scientist destroyed by his own creation and on the conflict between creator and creature, father and son.",
    "releaseDate": "2026-10-27",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "14dSCkL4odYZSoQ7BD8mZ2hnm149S56Ja",
    "type": "file",
    "title": "Frankenstein.2025.1080p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/14dSCkL4odYZSoQ7BD8mZ2hnm149S56Ja/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/7fsi4J7OFpz9PqGU9oYulVeqSNV.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7toYuoqiJ7FAYd0QEKKeMxFa6I1.jpg",
    "displayTitle": "Frankenstein: The Reborn Cut",
    "overview": "Frankenstein: The Reborn Cut is director Guillermo del Toro's extended version of his 2025 adaptation of *Frankenstein*, centered on a brilliant scientist destroyed by his own creation and on the conflict between creator and creature, father and son.",
    "releaseDate": "2026-10-27",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1il85rhhLWSAwAspRuk0QH0M5uYvNmF0L",
    "type": "file",
    "title": "Fallout.S02E04.The.Demon.in.the.Snow.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1il85rhhLWSAwAspRuk0QH0M5uYvNmF0L",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1tsAKlFRk6Vt45XgC-OMAInLvpWuLC-1s",
    "type": "file",
    "title": "Fallout.S02E04.The.Demon.in.the.Snow.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1tsAKlFRk6Vt45XgC-OMAInLvpWuLC-1s/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "18BqKuxHB5hu5YCqwy99IIL6jjx2z2XfW",
    "type": "file",
    "title": "Fallout.S02E03.The.Profligate.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/18BqKuxHB5hu5YCqwy99IIL6jjx2z2XfW",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1mNAsu9x0pT4He3SWSXeITMrjhrbLZ0d_",
    "type": "file",
    "title": "Fallout.S02E03.The.Profligate.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1mNAsu9x0pT4He3SWSXeITMrjhrbLZ0d_/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "13USAmCzWHkJ-kAX3e7H08rUOy4GK1oXj",
    "type": "file",
    "title": "Fallout.S02E02.The.Golden.Rule.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/13USAmCzWHkJ-kAX3e7H08rUOy4GK1oXj",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1Aeve_W8IvyGficc0xgP2OPd5n-wOX73L",
    "type": "file",
    "title": "Fallout.S02E02.The.Golden.Rule.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1Aeve_W8IvyGficc0xgP2OPd5n-wOX73L/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1PumwXFSRazj7exElY8MEZTuzXeIiVOGi",
    "type": "file",
    "title": "Fallout.S02E01.The.Innovator.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1PumwXFSRazj7exElY8MEZTuzXeIiVOGi",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1x5rmS6B3wfcsSX9TYpu0TFpy3ufC4O17",
    "type": "file",
    "title": "Fallout.S02E01.The.Innovator.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1x5rmS6B3wfcsSX9TYpu0TFpy3ufC4O17/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1zbfcOAMusFKE0UdeA6kSbtoaofUbm8Lc",
    "type": "file",
    "title": "Fallout S01E08 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/1zbfcOAMusFKE0UdeA6kSbtoaofUbm8Lc",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1YHBvv9Qu14dhmgjznYtYPdMiG1Uocb3_",
    "type": "file",
    "title": "Fallout S01E08 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1YHBvv9Qu14dhmgjznYtYPdMiG1Uocb3_/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1hLwhyRuNf3ebT8DtOUX0BaYExl2PLT0f",
    "type": "file",
    "title": "Fallout S01E07 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/1hLwhyRuNf3ebT8DtOUX0BaYExl2PLT0f",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1dDYgwKCPe5SPg4CiUiuh_73TrQr2z4tT",
    "type": "file",
    "title": "Fallout S01E07 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1dDYgwKCPe5SPg4CiUiuh_73TrQr2z4tT/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1-glFiQZOm3QapFYOPmRlRKEAUH00fxpI",
    "type": "file",
    "title": "Fallout S01E06 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/1-glFiQZOm3QapFYOPmRlRKEAUH00fxpI",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1VwB1QyBilH2sqA5-5js3JeDzNkLXEjfc",
    "type": "file",
    "title": "Fallout S01E06 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1VwB1QyBilH2sqA5-5js3JeDzNkLXEjfc/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1eaUsONstutRM8ccOSLrkgVcBuKq-itlU",
    "type": "file",
    "title": "Fallout S01E05 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/1eaUsONstutRM8ccOSLrkgVcBuKq-itlU",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "15h5eJmUiZQAY8MAsyoDRqqjw25DIl5wm",
    "type": "file",
    "title": "Fallout S01E05 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/15h5eJmUiZQAY8MAsyoDRqqjw25DIl5wm/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1o8pVPQIcsjflYOzKjwVXafeBhgfANngk",
    "type": "file",
    "title": "Fallout S01E04 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/1o8pVPQIcsjflYOzKjwVXafeBhgfANngk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1jYuksihPN7HTwZhDlF_2BY4NxY28iHQC",
    "type": "file",
    "title": "Fallout S01E04 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1jYuksihPN7HTwZhDlF_2BY4NxY28iHQC/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1kEpVCy46ieiZmvlDUuta-FfbNI1g-3Hm",
    "type": "file",
    "title": "Fallout S01E03 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/1kEpVCy46ieiZmvlDUuta-FfbNI1g-3Hm",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1Yo2rLN5tNB_djAFgN-oq6u5LTo9SQ5zx",
    "type": "file",
    "title": "Fallout S01E03 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1Yo2rLN5tNB_djAFgN-oq6u5LTo9SQ5zx/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1Wzgt9sPMeRpIuU2n8u4WStT2sdvhWJ4r",
    "type": "file",
    "title": "Fallout S01E02 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/1Wzgt9sPMeRpIuU2n8u4WStT2sdvhWJ4r",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1zJnbXIuITB1ygPflzvjuVjX2iFMQQQG0",
    "type": "file",
    "title": "Fallout S01E02 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1zJnbXIuITB1ygPflzvjuVjX2iFMQQQG0/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "displayTitle": "Fallout",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "genre": "TV Series"
  },
  {
    "id": "1xoZzFAfKurVF0L1SmcPRZvdUIP2L2LH5",
    "type": "file",
    "title": "Eternity.2025.1080p.AMZN.WEB-DL.DDP5.1.Atmos.H.264-4kHDHub.com",
    "url": "https://drive.google.com/drive/folders/1xoZzFAfKurVF0L1SmcPRZvdUIP2L2LH5",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/yiwGcjfDKXD5PqQnyKUU9kspWQQ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/fuacZLpnohQtLD0AhtCErcPVL98.jpg",
    "displayTitle": "Eternity",
    "overview": "In an afterlife where souls have one week to decide where to spend eternity, Joan is faced with the impossible choice between the man she spent her life with and her first love, who died young and has waited decades for her to arrive.",
    "releaseDate": "2025-11-10",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "16ASQbAIJkdlq2zvxLPP_FrPIu5mu9V-0",
    "type": "file",
    "title": "Eternity.2025.1080p.AMZN.WEB-DL.DDP5.1.Atmos.H.264-4kHDHub.com.mkv",
    "url": "https://drive.google.com/file/d/16ASQbAIJkdlq2zvxLPP_FrPIu5mu9V-0/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/yiwGcjfDKXD5PqQnyKUU9kspWQQ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/fuacZLpnohQtLD0AhtCErcPVL98.jpg",
    "displayTitle": "Eternity",
    "overview": "In an afterlife where souls have one week to decide where to spend eternity, Joan is faced with the impossible choice between the man she spent her life with and her first love, who died young and has waited decades for her to arrive.",
    "releaseDate": "2025-11-10",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "1dJ-m2hiKbM9lUR4KJNQ4yA50ulKAToAK",
    "type": "file",
    "title": "Eko.2025.1080p.NF.WEB-DL.Hindi-Multi.DDP5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1dJ-m2hiKbM9lUR4KJNQ4yA50ulKAToAK",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/tXdFEmtqLm8tewIErDJgnbTS9qs.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1NegG8bZRn3Fc1wluAbMeR19rym.jpg",
    "displayTitle": "Eko",
    "overview": "In the misty hills of Kaattukunnu, an aging woman and her servant boy struggle to survive the ghosts of the past, as the hunt for Kuriachan — a legendary dog breeder and outlaw — blurs the line between myth, memory, and vengeance, revealing that even in absence, he still rules the hills.",
    "releaseDate": "2025-11-21",
    "rating": 7.4,
    "genre": "Movies"
  },
  {
    "id": "1u5-Acxx61PeaWOC_cmoAxzZh0jG9WlGC",
    "type": "file",
    "title": "Eko.2025.1080p.NF.WEB-DL.Hindi-Multi.DDP5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1u5-Acxx61PeaWOC_cmoAxzZh0jG9WlGC/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/tXdFEmtqLm8tewIErDJgnbTS9qs.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1NegG8bZRn3Fc1wluAbMeR19rym.jpg",
    "displayTitle": "Eko",
    "overview": "In the misty hills of Kaattukunnu, an aging woman and her servant boy struggle to survive the ghosts of the past, as the hunt for Kuriachan — a legendary dog breeder and outlaw — blurs the line between myth, memory, and vengeance, revealing that even in absence, he still rules the hills.",
    "releaseDate": "2025-11-21",
    "rating": 7.4,
    "genre": "Movies"
  },
  {
    "id": "17RgqHWQlpDMel5zmEUx3_5aPwwQNvZmN",
    "type": "file",
    "title": "Dude.2025.4K-2160p.SDR.10Bit.NF.WEB-DL.Hindi-Multi.DDP5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/17RgqHWQlpDMel5zmEUx3_5aPwwQNvZmN",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/oLUbL4RtynlTtKd1byseeOCkIZO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/kDRkOFPkjYjubhiIcvurBKuLSRI.jpg",
    "displayTitle": "Dude",
    "overview": "Childhood friends Agan and Kural are inseparable. When Kural encounters romantic troubles, Agan must balance his hidden feelings for her with his desire to ensure her happiness.",
    "releaseDate": "2025-10-17",
    "rating": 5.6,
    "genre": "Movies"
  },
  {
    "id": "1W7YJvScGqSW7p68ncKhw_yw56P914PFo",
    "type": "file",
    "title": "Dude.2025.4K-2160p.SDR.10Bit.NF.WEB-DL.Hindi-Multi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1W7YJvScGqSW7p68ncKhw_yw56P914PFo/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/oLUbL4RtynlTtKd1byseeOCkIZO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/kDRkOFPkjYjubhiIcvurBKuLSRI.jpg",
    "displayTitle": "Dude",
    "overview": "Childhood friends Agan and Kural are inseparable. When Kural encounters romantic troubles, Agan must balance his hidden feelings for her with his desire to ensure her happiness.",
    "releaseDate": "2025-10-17",
    "rating": 5.6,
    "genre": "Movies"
  },
  {
    "id": "1_FaQuSGOcyeLoIvXzChDe05LuxHH1pZg",
    "type": "file",
    "title": "Doraemon the Movie - Nobitas New Dinosaur (2020) 1080p 10bit BluRay HEVC x265 [Hindi-Tamil-Telugu TV-DL DDP 2.0 224kbps + Japanese DDP 7.1] ESub-(TPN-4kHdHub)",
    "url": "https://drive.google.com/drive/folders/1_FaQuSGOcyeLoIvXzChDe05LuxHH1pZg",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/wxCZmXRJa8hSv1Tpih8TBSR4o6b.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9aWXBrBe9ZnejsgGvDuN70prKEG.jpg",
    "displayTitle": "Doraemon: Nobita's New Dinosaur",
    "overview": "Nobita accidentally finds a fossil dinosaur egg mixed with rocks in the dinosaur fossil exhibition site that he had visited before. He returns it to its original state with the 'time blanket'.",
    "releaseDate": "2020-08-07",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1dlSWXvw4RP73FodJvmdDI6rr2pkvFgi3",
    "type": "file",
    "title": "Doraemon the Movie - Nobitas New Dinosaur (2020) 1080p 10bit BluRay HEVC x265 [Hindi-Tamil-Telugu TV-DL DDP 2.0 224kbps + Japanese DDP 7.1] ESub-(TPN-4kHdHub).mkv",
    "url": "https://drive.google.com/file/d/1dlSWXvw4RP73FodJvmdDI6rr2pkvFgi3/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/wxCZmXRJa8hSv1Tpih8TBSR4o6b.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9aWXBrBe9ZnejsgGvDuN70prKEG.jpg",
    "displayTitle": "Doraemon: Nobita's New Dinosaur",
    "overview": "Nobita accidentally finds a fossil dinosaur egg mixed with rocks in the dinosaur fossil exhibition site that he had visited before. He returns it to its original state with the 'time blanket'.",
    "releaseDate": "2020-08-07",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1LC_mF4tFTz278DT9NhQ06bIRGzlasV42",
    "type": "file",
    "title": "Doraemon Nobita's Earth Symphony (2024) 1080p BluRay [Hindi DD 2.0 + Japanese DD 5.1] x264 (WiKi-4kHdHub.com)",
    "url": "https://drive.google.com/drive/folders/1LC_mF4tFTz278DT9NhQ06bIRGzlasV42",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/1W5Kg4K27U3dx9Kxb8DaE6WFLHI.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/Z3mSxuPRNiFYxf1LBoGz3YrJzC.jpg",
    "displayTitle": "Doraemon: Nobita's Earth Symphony",
    "overview": "When a malevolent entity intent on eradicating music from the world surfaces, Nobita and his friends must unite with supernatural companions to safeguard the planet.",
    "releaseDate": "2024-03-01",
    "rating": 6.7,
    "genre": "Movies"
  },
  {
    "id": "1JqNDu04McDvukN-lP2WDl-m8Hb5TG43j",
    "type": "file",
    "title": "Doraemon Nobita's Earth Symphony (2024) 1080p BluRay [Hindi DD 2.0 + Japanese DD 5.1] x264 (WiKi-4kHdHub.com).mkv",
    "url": "https://drive.google.com/file/d/1JqNDu04McDvukN-lP2WDl-m8Hb5TG43j/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/1W5Kg4K27U3dx9Kxb8DaE6WFLHI.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/Z3mSxuPRNiFYxf1LBoGz3YrJzC.jpg",
    "displayTitle": "Doraemon: Nobita's Earth Symphony",
    "overview": "When a malevolent entity intent on eradicating music from the world surfaces, Nobita and his friends must unite with supernatural companions to safeguard the planet.",
    "releaseDate": "2024-03-01",
    "rating": 6.7,
    "genre": "Movies"
  },
  {
    "id": "1P1Mlr71dU4ziYwz4DUqV0PcbZSrO-BmO",
    "type": "file",
    "title": "Dies.Irae.2025.4K-2160p.SDR.JHS.WEB-DL.Hindi-Multi.DDP5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1P1Mlr71dU4ziYwz4DUqV0PcbZSrO-BmO",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/s3mYEtTVUIU05ampe0rV3lCJ5eQ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/96RSnU8iIxB6OSYkN8ZksfQgZns.jpg",
    "displayTitle": "Dies Irae",
    "overview": "'Dies Irae' from Wolfgang Amadeus Mozart's Requiem. This is a fully original film impression, realized using the technique of painting animation performed directly under the camera (each frame will be painted with oil paints on stretcher bars). The film's script is inspired by the Apocalypse of St. John from the New Testament. Jasińska creates an impressionistic story around the vision of the four horses and riders of the Apocalypse.",
    "releaseDate": "2006-10-31",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1ZZHb-cR0R0Jda6OCJfQ4Qoa0bBL6ugNn",
    "type": "file",
    "title": "Dies.Irae.2025.4K-2160p.SDR.JHS.WEB-DL.Hindi-Multi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1ZZHb-cR0R0Jda6OCJfQ4Qoa0bBL6ugNn/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/s3mYEtTVUIU05ampe0rV3lCJ5eQ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/96RSnU8iIxB6OSYkN8ZksfQgZns.jpg",
    "displayTitle": "Dies Irae",
    "overview": "'Dies Irae' from Wolfgang Amadeus Mozart's Requiem. This is a fully original film impression, realized using the technique of painting animation performed directly under the camera (each frame will be painted with oil paints on stretcher bars). The film's script is inspired by the Apocalypse of St. John from the New Testament. Jasińska creates an impressionistic story around the vision of the four horses and riders of the Apocalypse.",
    "releaseDate": "2006-10-31",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1wuZKWbL3mZ_pQwwu51YARaJkP41A0j8v",
    "type": "file",
    "title": "Dies.Irae.2025.1080p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1wuZKWbL3mZ_pQwwu51YARaJkP41A0j8v",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/s3mYEtTVUIU05ampe0rV3lCJ5eQ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/96RSnU8iIxB6OSYkN8ZksfQgZns.jpg",
    "displayTitle": "Dies Irae",
    "overview": "'Dies Irae' from Wolfgang Amadeus Mozart's Requiem. This is a fully original film impression, realized using the technique of painting animation performed directly under the camera (each frame will be painted with oil paints on stretcher bars). The film's script is inspired by the Apocalypse of St. John from the New Testament. Jasińska creates an impressionistic story around the vision of the four horses and riders of the Apocalypse.",
    "releaseDate": "2006-10-31",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1I89OC95IUYcVKe3yn-XAEPozCN0yVXOL",
    "type": "file",
    "title": "Dies.Irae.2025.1080p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1I89OC95IUYcVKe3yn-XAEPozCN0yVXOL/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/s3mYEtTVUIU05ampe0rV3lCJ5eQ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/96RSnU8iIxB6OSYkN8ZksfQgZns.jpg",
    "displayTitle": "Dies Irae",
    "overview": "'Dies Irae' from Wolfgang Amadeus Mozart's Requiem. This is a fully original film impression, realized using the technique of painting animation performed directly under the camera (each frame will be painted with oil paints on stretcher bars). The film's script is inspired by the Apocalypse of St. John from the New Testament. Jasińska creates an impressionistic story around the vision of the four horses and riders of the Apocalypse.",
    "releaseDate": "2006-10-31",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1OLmhsa1kCeSerlGsJAnuSgBYRGGazG5U",
    "type": "file",
    "title": "Dhurandhar.2025.DS4K.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1OLmhsa1kCeSerlGsJAnuSgBYRGGazG5U",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/ov8vrRLZGoXHpYjSY9Vpv1tHJX7.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gRoZG3Z0zJxgElmTsVHOl2dNYXe.jpg",
    "displayTitle": "Dhurandhar: The Revenge",
    "overview": "As rivals close in, the mission spirals into a personal war, spurring a bloodbath in Lyari. Navigating maddening power, a long-kept cover is now at stake!",
    "releaseDate": "2026-03-18",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1znoW4l3cRSXDd5wRLuu1rWQwADSAu9ml",
    "type": "file",
    "title": "Dhurandhar.2025.DS4K.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1znoW4l3cRSXDd5wRLuu1rWQwADSAu9ml/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/ov8vrRLZGoXHpYjSY9Vpv1tHJX7.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gRoZG3Z0zJxgElmTsVHOl2dNYXe.jpg",
    "displayTitle": "Dhurandhar: The Revenge",
    "overview": "As rivals close in, the mission spirals into a personal war, spurring a bloodbath in Lyari. Navigating maddening power, a long-kept cover is now at stake!",
    "releaseDate": "2026-03-18",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1zx8x06MgmSpd4gHD1w4T0ZL7LSrTVnE2",
    "type": "file",
    "title": "Dhadak-2.2025.1080p.Hindi.WEB-DL.5.1.ESubs.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1zx8x06MgmSpd4gHD1w4T0ZL7LSrTVnE2",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/1XoyvBhNNdDlN5HKxWEAzhIOYSU.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/t2lCQMpEIpXKRAFksNEQzAPIF4r.jpg",
    "displayTitle": "Dhadak 2",
    "overview": "When Neelesh, an idealistic law student from a marginalised section of society, steps into a prestigious institution, he is thrust into a world that doesn't reflect his own. His friendship with Vidhi offers hope-until a wave of tragedy exposes the deep-rooted hierarchies he tried to outrun. He must confront the invisible forces that shape who we are allowed to become and who we are allowed to love.",
    "releaseDate": "2025-08-01",
    "rating": 6.9,
    "genre": "Movies"
  },
  {
    "id": "1khdnf3I5WggtZICeyFlpjbRvTZJWO-1s",
    "type": "file",
    "title": "Dhadak-2.2025.1080p.Hindi.WEB-DL.5.1.ESubs.x264-HDHub4u.Ms (1).mkv",
    "url": "https://drive.google.com/file/d/1khdnf3I5WggtZICeyFlpjbRvTZJWO-1s/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/1XoyvBhNNdDlN5HKxWEAzhIOYSU.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/t2lCQMpEIpXKRAFksNEQzAPIF4r.jpg",
    "displayTitle": "Dhadak 2",
    "overview": "When Neelesh, an idealistic law student from a marginalised section of society, steps into a prestigious institution, he is thrust into a world that doesn't reflect his own. His friendship with Vidhi offers hope-until a wave of tragedy exposes the deep-rooted hierarchies he tried to outrun. He must confront the invisible forces that shape who we are allowed to become and who we are allowed to love.",
    "releaseDate": "2025-08-01",
    "rating": 6.9,
    "genre": "Movies"
  },
  {
    "id": "1pXyfQGhbLX9RuSoikPdC8__PPAsEuJfb",
    "type": "file",
    "title": "Dhadak-2.2025.1080p.Hindi.WEB-DL.5.1.ESubs.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1pXyfQGhbLX9RuSoikPdC8__PPAsEuJfb/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/1XoyvBhNNdDlN5HKxWEAzhIOYSU.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/t2lCQMpEIpXKRAFksNEQzAPIF4r.jpg",
    "displayTitle": "Dhadak 2",
    "overview": "When Neelesh, an idealistic law student from a marginalised section of society, steps into a prestigious institution, he is thrust into a world that doesn't reflect his own. His friendship with Vidhi offers hope-until a wave of tragedy exposes the deep-rooted hierarchies he tried to outrun. He must confront the invisible forces that shape who we are allowed to become and who we are allowed to love.",
    "releaseDate": "2025-08-01",
    "rating": 6.9,
    "genre": "Movies"
  },
  {
    "id": "1TCVUxIvc0NKi6EbFtWMiIc0ClJL3Hjm1",
    "type": "file",
    "title": "Dhadak-2.2025.1080p.Hindi.WEB-DL.5.1.ESubs.x264-HDHub4u.Ms (1)",
    "url": "https://drive.google.com/drive/folders/1TCVUxIvc0NKi6EbFtWMiIc0ClJL3Hjm1",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/1XoyvBhNNdDlN5HKxWEAzhIOYSU.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/t2lCQMpEIpXKRAFksNEQzAPIF4r.jpg",
    "displayTitle": "Dhadak 2",
    "overview": "When Neelesh, an idealistic law student from a marginalised section of society, steps into a prestigious institution, he is thrust into a world that doesn't reflect his own. His friendship with Vidhi offers hope-until a wave of tragedy exposes the deep-rooted hierarchies he tried to outrun. He must confront the invisible forces that shape who we are allowed to become and who we are allowed to love.",
    "releaseDate": "2025-08-01",
    "rating": 6.9,
    "genre": "Movies"
  },
  {
    "id": "1ThQAlpCxrpjf1nepBvtY14H4BJtY9Fo_",
    "type": "file",
    "title": "Demon.Slayer.Kimetsu.No.Yaiba.Infinity.Castle.2025.1080p.WEB-DL.Japanese.AAC2.0.H.264.ESubs-Cassu (4kHDHub.com)",
    "url": "https://drive.google.com/drive/folders/1ThQAlpCxrpjf1nepBvtY14H4BJtY9Fo_",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/fWVSwgjpT2D78VUh6X8UBd2rorW.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1RgPyOhN4DRs225BGTlHJqCudII.jpg",
    "displayTitle": "Demon Slayer: Kimetsu no Yaiba Infinity Castle",
    "overview": "The Demon Slayer Corps are drawn into the Infinity Castle, where Tanjiro, Nezuko, and the Hashira face terrifying Upper Rank demons in a desperate fight as the final battle against Muzan Kibutsuji begins.",
    "releaseDate": "2025-07-18",
    "rating": 8.8,
    "genre": "Anime"
  },
  {
    "id": "1AXrRVauFvoTcPAkUw30yeAPnRcGVpLtl",
    "type": "file",
    "title": "Demon.Slayer.Kimetsu.No.Yaiba.Infinity.Castle.2025.1080p.WEB-DL.Japanese.AAC2.0.H.264.ESubs-Cassu (4kHDHub.com).mkv",
    "url": "https://drive.google.com/file/d/1AXrRVauFvoTcPAkUw30yeAPnRcGVpLtl/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/fWVSwgjpT2D78VUh6X8UBd2rorW.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1RgPyOhN4DRs225BGTlHJqCudII.jpg",
    "displayTitle": "Demon Slayer: Kimetsu no Yaiba Infinity Castle",
    "overview": "The Demon Slayer Corps are drawn into the Infinity Castle, where Tanjiro, Nezuko, and the Hashira face terrifying Upper Rank demons in a desperate fight as the final battle against Muzan Kibutsuji begins.",
    "releaseDate": "2025-07-18",
    "rating": 8.8,
    "genre": "Anime"
  },
  {
    "id": "1vQm1gIUAxYd80TA33Uyw9W8rUFrPIaEI",
    "type": "file",
    "title": "Daredevil.Born.Again.S02E04.Gloves.Off.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.264-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1vQm1gIUAxYd80TA33Uyw9W8rUFrPIaEI",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg",
    "backdrop": null,
    "displayTitle": "Daredevil Born Again",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1_Ji4-bX9KhlLLlKrI79hFvpL-1nxrXNU",
    "type": "file",
    "title": "Daredevil.Born.Again.S02E04.Gloves.Off.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.264-4kHdHub.Com (1).mkv",
    "url": "https://drive.google.com/file/d/1_Ji4-bX9KhlLLlKrI79hFvpL-1nxrXNU/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg",
    "backdrop": null,
    "displayTitle": "Daredevil Born Again",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1xApM-gX87y4wqokeLeo1hV2NChngq2qf",
    "type": "file",
    "title": "Daredevil.Born.Again.S02E04.Gloves.Off.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1xApM-gX87y4wqokeLeo1hV2NChngq2qf/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg",
    "backdrop": null,
    "displayTitle": "Daredevil Born Again",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1aaCM10apIHWGmCJM8FdSniDzZjJxL8zW",
    "type": "file",
    "title": "Daredevil.Born.Again.S02E04.Gloves.Off.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.264-4kHdHub.Com (1)",
    "url": "https://drive.google.com/drive/folders/1aaCM10apIHWGmCJM8FdSniDzZjJxL8zW",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg",
    "backdrop": null,
    "displayTitle": "Daredevil Born Again",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "16NjZjoE_3FVQBJLOGEZxJni8LWXRhKG8",
    "type": "file",
    "title": "Daredevil.Born.Again.S02E03.The.Scales.and.The.Sword.1080p.DSNP.WEB-DL.Hindi.DDP5.1.Engljsh.DDP5.1.Atmos.H.264-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/16NjZjoE_3FVQBJLOGEZxJni8LWXRhKG8",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg",
    "backdrop": null,
    "displayTitle": "Daredevil Born Again",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1DfBi4qdJxkAIDNt1Swt96aiGhrpOCbNH",
    "type": "file",
    "title": "Daredevil.Born.Again.S02E03.The.Scales.and.The.Sword.1080p.DSNP.WEB-DL.Hindi.DDP5.1.Engljsh.DDP5.1.Atmos.H.264-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1DfBi4qdJxkAIDNt1Swt96aiGhrpOCbNH/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg",
    "backdrop": null,
    "displayTitle": "Daredevil Born Again",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1_IzWGE9-0FpVLfvFMNNmQDe3fnbgtxO_",
    "type": "file",
    "title": "Daredevil.Born.Again.S02E01.The.Northern.Star.2160p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.DV.HDR.H.265-4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/1_IzWGE9-0FpVLfvFMNNmQDe3fnbgtxO_",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg",
    "backdrop": null,
    "displayTitle": "Daredevil Born Again",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1EJWgybcM7H_cPJxMNNRv9iHbY3-tIj8w",
    "type": "file",
    "title": "Daredevil.Born.Again.S02E01.The.Northern.Star.2160p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.DV.HDR.H.265-4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1EJWgybcM7H_cPJxMNNRv9iHbY3-tIj8w/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg",
    "backdrop": null,
    "displayTitle": "Daredevil Born Again",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "17s36MEjJL79cjtPfmQUyAONuYJji7c-1",
    "type": "file",
    "title": "Colour.Photo.2020.1080p.WEB-DL.Hindi.ORG.2.0-Telugu.ESub.x264-HDHub4u.Tv",
    "url": "https://drive.google.com/drive/folders/17s36MEjJL79cjtPfmQUyAONuYJji7c-1",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/c6P4zWRUbyoknRSBr1LUR3rzJX9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/nV0LSOcrdjPtTc4NmR1x33Wc64U.jpg",
    "displayTitle": "Colour Photo",
    "overview": "Jayakrishna is a dark-skinned guy who falls head over heels on Deepu but keeps his feelings to himself. As time passes by, a gang in his college beats him up and this issue brings Deepu closer to him. Slowly the friendship turns into love and this does not go well with Deepu’s brother Rama Raju. The rest of the story is as to how the couple reunites after facing several problems.",
    "releaseDate": "2020-10-23",
    "rating": 7.4,
    "genre": "Movies"
  },
  {
    "id": "1YwsL1Ax1uwnXmcvW8TxhjCJ9-uI1fZ_V",
    "type": "file",
    "title": "Colour.Photo.2020.1080p.WEB-DL.Hindi.ORG.2.0-Telugu.ESub.x264-HDHub4u.Tv.mkv",
    "url": "https://drive.google.com/file/d/1YwsL1Ax1uwnXmcvW8TxhjCJ9-uI1fZ_V/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/c6P4zWRUbyoknRSBr1LUR3rzJX9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/nV0LSOcrdjPtTc4NmR1x33Wc64U.jpg",
    "displayTitle": "Colour Photo",
    "overview": "Jayakrishna is a dark-skinned guy who falls head over heels on Deepu but keeps his feelings to himself. As time passes by, a gang in his college beats him up and this issue brings Deepu closer to him. Slowly the friendship turns into love and this does not go well with Deepu’s brother Rama Raju. The rest of the story is as to how the couple reunites after facing several problems.",
    "releaseDate": "2020-10-23",
    "rating": 7.4,
    "genre": "Movies"
  },
  {
    "id": "13xlF6ZlV8IQeGOVFxqpAWCHrRnhAwLMm",
    "type": "file",
    "title": "Chatha.Pacha.The.Ring.of.Rowdies.2026.1080p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/13xlF6ZlV8IQeGOVFxqpAWCHrRnhAwLMm",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/wYXy20uC7aW7ArJJDRWR5E8dDL1.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7ocFvtRnNXwrNJLJRWa0kKVPRW0.jpg",
    "displayTitle": "Chatha Pacha: The Ring of Rowdies",
    "overview": "In the heart of Fort Kochi, three brothers and their crew of unlikely misfits stumble into the wild world of WWE-style costumed wrestling. What begins as a scrappy hustle soon explodes into a riot of masks, egos, and full-blown madness, all set against the backdrop of a city that never plays by the rules. But can their brotherhood survive when the real fight begins outside the ropes?",
    "releaseDate": "2026-01-22",
    "rating": 5.8,
    "genre": "Movies"
  },
  {
    "id": "1WLFMY8tTC6Paz1O01UnrhDkTgCWL5SNW",
    "type": "file",
    "title": "Chatha.Pacha.The.Ring.of.Rowdies.2026.1080p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1WLFMY8tTC6Paz1O01UnrhDkTgCWL5SNW/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/wYXy20uC7aW7ArJJDRWR5E8dDL1.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7ocFvtRnNXwrNJLJRWa0kKVPRW0.jpg",
    "displayTitle": "Chatha Pacha: The Ring of Rowdies",
    "overview": "In the heart of Fort Kochi, three brothers and their crew of unlikely misfits stumble into the wild world of WWE-style costumed wrestling. What begins as a scrappy hustle soon explodes into a riot of masks, egos, and full-blown madness, all set against the backdrop of a city that never plays by the rules. But can their brotherhood survive when the real fight begins outside the ropes?",
    "releaseDate": "2026-01-22",
    "rating": 5.8,
    "genre": "Movies"
  },
  {
    "id": "1XlTIlKyde6o7AOsXzGx0L4dXhUPw0Ego",
    "type": "file",
    "title": "Chainsaw.Man.The.Movie.Reze.Arc.2025.1080p.AMZN.WEB-DL.Multi.DDP5.1.H.264-4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/1XlTIlKyde6o7AOsXzGx0L4dXhUPw0Ego",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/crBfxNvvsQV3rATX12EuX4W9ECo.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gqTz24ZRsCP6AKjARmEivY7m0cK.jpg",
    "displayTitle": "Chainsaw Man - The Movie: Reze Arc",
    "overview": "In a world where devils are born from humanity’s fears, Denji has only ever dreamed of living a simple life, eating good food, finding happiness, and experiencing the warmth of being loved. Then, one rainy afternoon, fate leads him to Reze, a mysterious girl working at a small café. With her disarming smile, playful charm, and unexpected kindness, she offers Denji something he has rarely known—a glimpse of an ordinary life beyond bloodshed and chaos.",
    "releaseDate": "2025-09-19",
    "rating": 8.6,
    "genre": "Anime"
  },
  {
    "id": "1POyqg7ItuaVVi1eDiA0udIJmd7itEbhJ",
    "type": "file",
    "title": "Chainsaw.Man.The.Movie.Reze.Arc.2025.1080p.AMZN.WEB-DL.Multi.DDP5.1.H.264-4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1POyqg7ItuaVVi1eDiA0udIJmd7itEbhJ/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/crBfxNvvsQV3rATX12EuX4W9ECo.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gqTz24ZRsCP6AKjARmEivY7m0cK.jpg",
    "displayTitle": "Chainsaw Man - The Movie: Reze Arc",
    "overview": "In a world where devils are born from humanity’s fears, Denji has only ever dreamed of living a simple life, eating good food, finding happiness, and experiencing the warmth of being loved. Then, one rainy afternoon, fate leads him to Reze, a mysterious girl working at a small café. With her disarming smile, playful charm, and unexpected kindness, she offers Denji something he has rarely known—a glimpse of an ordinary life beyond bloodshed and chaos.",
    "releaseDate": "2025-09-19",
    "rating": 8.6,
    "genre": "Anime"
  },
  {
    "id": "1Wc8xBaaNcUGU5VSc1JvYqgnFbf_Znno1",
    "type": "file",
    "title": "Bugonia (2025) 2160p AMZN WEB-DL HEVC [Hindi DDP 5.1 + English DDPA 5.1] x265 (FLUX-LUMiX)",
    "url": "https://drive.google.com/drive/folders/1Wc8xBaaNcUGU5VSc1JvYqgnFbf_Znno1",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/rSdOua3wKMEaFWDcKAYWRjXQWOt.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tN3pTxkQoP96wtaEahYuRVdUWb2.jpg",
    "displayTitle": "Bugonia",
    "overview": "Two conspiracy obsessed young men kidnap the high-powered CEO of a major company, convinced that she is an alien intent on destroying planet Earth.",
    "releaseDate": "2025-10-23",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1AxRyufJIvet7dvL0rSnU2e7BrdbtVmtb",
    "type": "file",
    "title": "Bugonia (2025) 2160p AMZN WEB-DL HEVC [Hindi DDP 5.1 + English DDPA 5.1] x265 (FLUX-LUMiX).mkv",
    "url": "https://drive.google.com/file/d/1AxRyufJIvet7dvL0rSnU2e7BrdbtVmtb/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/rSdOua3wKMEaFWDcKAYWRjXQWOt.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tN3pTxkQoP96wtaEahYuRVdUWb2.jpg",
    "displayTitle": "Bugonia",
    "overview": "Two conspiracy obsessed young men kidnap the high-powered CEO of a major company, convinced that she is an alien intent on destroying planet Earth.",
    "releaseDate": "2025-10-23",
    "rating": 7.3,
    "genre": "Movies"
  },
  {
    "id": "1eQUo0I1-kVCjR02NriGyxduW8xPYUzO8",
    "type": "file",
    "title": "Bait.S01.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.264-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1eQUo0I1-kVCjR02NriGyxduW8xPYUzO8",
    "color": "bg-[#90f1ef]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "Bait S01 1- 1 H 264- Com",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1ghRevlGesH59bDHhVpBZD3JtZMtY2lRc",
    "type": "file",
    "title": "BadAss-RaviKumar.2025.1080p.Hindi.DS4K.WEB-DL.5.1.HC-ESub.x264-HDHub4u.Tv",
    "url": "https://drive.google.com/drive/folders/1ghRevlGesH59bDHhVpBZD3JtZMtY2lRc",
    "color": "bg-[#ff70a6]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "Badass-ravikumar",
    "overview": "",
    "releaseDate": "2025-01-01",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "17r7rjZYw8ladb9g-OFtw05aZcUUSLVHb",
    "type": "file",
    "title": "BadAss-RaviKumar.2025.1080p.Hindi.DS4K.WEB-DL.5.1.HC-ESub.x264-HDHub4u.Tv.mkv",
    "url": "https://drive.google.com/file/d/17r7rjZYw8ladb9g-OFtw05aZcUUSLVHb/view?usp=drivesdk",
    "color": "bg-[#ffde00]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "Badass-ravikumar",
    "overview": "",
    "releaseDate": "2025-01-01",
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "15GWaBW3-OKa-TlTj1-HC04jXyNExuE7G",
    "type": "file",
    "title": "Bad.Girl.2025.4K-2160p.SDR.JHS.WEB-DL.Hindi-Multi.DDP5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/15GWaBW3-OKa-TlTj1-HC04jXyNExuE7G",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/kqXK1EI5G5yVEQNyrbakWeewZ7F.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/dRKSzWHd0llleTD75B9MXU2QraF.jpg",
    "displayTitle": "Bad Girl",
    "overview": "Bad girl Amy is given one last chance by her adoptive parents, who think her friendship with local girl Chloe is a step in the right direction. But when Amy discovers that Chloe harbors a dark secret, she finds herself fighting for her life.",
    "releaseDate": "2016-08-11",
    "rating": 6,
    "genre": "Movies"
  },
  {
    "id": "1iVqAkkLw8m0kImH-Rdwm1qxrHKMrShdr",
    "type": "file",
    "title": "Bad.Girl.2025.4K-2160p.SDR.JHS.WEB-DL.Hindi-Multi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1iVqAkkLw8m0kImH-Rdwm1qxrHKMrShdr/view?usp=drivesdk",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/kqXK1EI5G5yVEQNyrbakWeewZ7F.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/dRKSzWHd0llleTD75B9MXU2QraF.jpg",
    "displayTitle": "Bad Girl",
    "overview": "Bad girl Amy is given one last chance by her adoptive parents, who think her friendship with local girl Chloe is a step in the right direction. But when Amy discovers that Chloe harbors a dark secret, she finds herself fighting for her life.",
    "releaseDate": "2016-08-11",
    "rating": 6,
    "genre": "Movies"
  },
  {
    "id": "11DxE0jNeB5fJfkdiemtHiyQMDSDa_lSl",
    "type": "file",
    "title": "Arcane.S02.720p.English.WEB-DL.5.1.ESub.x264-HDHub4u.Tv",
    "url": "https://drive.google.com/drive/folders/11DxE0jNeB5fJfkdiemtHiyQMDSDa_lSl",
    "color": "bg-[#bde0fe]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "Arcane S02 5 1 Esub -Hdhub4u Tv",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1dbkgZEoPUgFSlMn2VL0Cr3WBAxjyIwOk",
    "type": "file",
    "title": "Arcane.S01.720p.English.BluRay.5.1.ESub.x264-HDHub4u.Tv",
    "url": "https://drive.google.com/drive/folders/1dbkgZEoPUgFSlMn2VL0Cr3WBAxjyIwOk",
    "color": "bg-[#ffafcc]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "Arcane S01 5 1 Esub -Hdhub4u Tv",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1YmUxauWnjwB4PXuD0puyyFQFPCq0mx1p",
    "type": "file",
    "title": "Andor.S02.1080p.10Bit.WEB-DL.Hindi.5.1-English.5.1.HEVC.x265-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1YmUxauWnjwB4PXuD0puyyFQFPCq0mx1p",
    "color": "bg-[#ffc8dd]",
    "poster": null,
    "backdrop": null,
    "displayTitle": "Andor S02 5 1- 5 1 -Hdhub4u Ms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "Movies"
  },
  {
    "id": "1_PLDsOhZ65Ld4mmJ4fTdJlu1gtoAUt2g",
    "type": "file",
    "title": "Aaromaley.2025.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1_PLDsOhZ65Ld4mmJ4fTdJlu1gtoAUt2g",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/80YOW8UVr1ublMX2Q638MCdS2Q4.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/sBkt74K37VWbsAyuNe6Rk8PBvLm.jpg",
    "displayTitle": "Aaromaley",
    "overview": "Ajith, a romantic dreamer faces reality when forced to work at a matchmaking agency under Anjali,a pragmatic, grounded woman, devoid of dreamy illusions. Their conflicting ideologies become the foundation of a relationship that’s as charming as it is unfiltered.",
    "releaseDate": "2025-11-07",
    "rating": 6.8,
    "genre": "Movies"
  },
  {
    "id": "1_wAm02ggaIfGpQ8yIwBt40QCiIJuh0Y_",
    "type": "file",
    "title": "Aaromaley.2025.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1_wAm02ggaIfGpQ8yIwBt40QCiIJuh0Y_/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/80YOW8UVr1ublMX2Q638MCdS2Q4.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/sBkt74K37VWbsAyuNe6Rk8PBvLm.jpg",
    "displayTitle": "Aaromaley",
    "overview": "Ajith, a romantic dreamer faces reality when forced to work at a matchmaking agency under Anjali,a pragmatic, grounded woman, devoid of dreamy illusions. Their conflicting ideologies become the foundation of a relationship that’s as charming as it is unfiltered.",
    "releaseDate": "2025-11-07",
    "rating": 6.8,
    "genre": "Movies"
  },
  {
    "id": "1Ebocv2W7cPTF8zkVWOi6J0HNEAnpZ1Pp",
    "type": "file",
    "title": "A.Knight.of.the.Seven.Kingdoms.S01E06.The.Morrow.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1Ebocv2W7cPTF8zkVWOi6J0HNEAnpZ1Pp",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/k8yARbD9iYn2nRX2HvsopfKDN2r.jpg",
    "backdrop": null,
    "displayTitle": "A Knight Of The Seven Kingdoms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "15o1HMwKwe76QBDu6ydMykxgIo8aascbg",
    "type": "file",
    "title": "A.Knight.of.the.Seven.Kingdoms.S01E06.The.Morrow.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/15o1HMwKwe76QBDu6ydMykxgIo8aascbg/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/k8yARbD9iYn2nRX2HvsopfKDN2r.jpg",
    "backdrop": null,
    "displayTitle": "A Knight Of The Seven Kingdoms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "11IQbiKwppfTDlWg5g7Bgum7rAEPB3X_y",
    "type": "file",
    "title": "A.Knight.of.the.Seven.Kingdoms.S01E05.In.the.Name.of.the.Mother.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/11IQbiKwppfTDlWg5g7Bgum7rAEPB3X_y",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/k8yARbD9iYn2nRX2HvsopfKDN2r.jpg",
    "backdrop": null,
    "displayTitle": "A Knight Of The Seven Kingdoms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "13d8a6ZHjh63-amUNuwR50PBVsGX-K8qK",
    "type": "file",
    "title": "A.Knight.of.the.Seven.Kingdoms.S01E05.In.the.Name.of.the.Mother.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/13d8a6ZHjh63-amUNuwR50PBVsGX-K8qK/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/k8yARbD9iYn2nRX2HvsopfKDN2r.jpg",
    "backdrop": null,
    "displayTitle": "A Knight Of The Seven Kingdoms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1xmnNUpkHHIp39WCffY8FpF_WQSl73T0R",
    "type": "file",
    "title": "A.Knight.of.the.Seven.Kingdoms.S01E04.Seven.2160p.MAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1xmnNUpkHHIp39WCffY8FpF_WQSl73T0R",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/k8yARbD9iYn2nRX2HvsopfKDN2r.jpg",
    "backdrop": null,
    "displayTitle": "A Knight Of The Seven Kingdoms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1bhdBvsXs-p6u_1fdzNnT5k82ijBsCXS5",
    "type": "file",
    "title": "A.Knight.of.the.Seven.Kingdoms.S01E04.Seven.2160p.MAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1bhdBvsXs-p6u_1fdzNnT5k82ijBsCXS5/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/k8yARbD9iYn2nRX2HvsopfKDN2r.jpg",
    "backdrop": null,
    "displayTitle": "A Knight Of The Seven Kingdoms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1Z1-eooT-x6uoUH1XVs-p-M1bFWdnZKhN",
    "type": "file",
    "title": "A.Knight.of.the.Seven.Kingdoms.S01E03.The.Squire.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
    "url": "https://drive.google.com/drive/folders/1Z1-eooT-x6uoUH1XVs-p-M1bFWdnZKhN",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/k8yARbD9iYn2nRX2HvsopfKDN2r.jpg",
    "backdrop": null,
    "displayTitle": "A Knight Of The Seven Kingdoms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1NxEyVkp0ZoNB_7zz8I4iGc3gJLMhAUmQ",
    "type": "file",
    "title": "A.Knight.of.the.Seven.Kingdoms.S01E03.The.Squire.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1NxEyVkp0ZoNB_7zz8I4iGc3gJLMhAUmQ/view?usp=drivesdk",
    "color": "bg-[#ff70a6]",
    "poster": "https://image.tmdb.org/t/p/w500/k8yARbD9iYn2nRX2HvsopfKDN2r.jpg",
    "backdrop": null,
    "displayTitle": "A Knight Of The Seven Kingdoms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1lTKLVetmdaGnScVPKPS9qgrak3mW1prc",
    "type": "file",
    "title": "A.Knight.of.the.Seven.Kingdoms.S01E02.Hard.Salt.Beef.2160p.CRAV.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.H.265-4kHDHub.Com",
    "url": "https://drive.google.com/drive/folders/1lTKLVetmdaGnScVPKPS9qgrak3mW1prc",
    "color": "bg-[#ffde00]",
    "poster": "https://image.tmdb.org/t/p/w500/k8yARbD9iYn2nRX2HvsopfKDN2r.jpg",
    "backdrop": null,
    "displayTitle": "A Knight Of The Seven Kingdoms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1iz-BXDY8LGceIgtwAigbkH7FtTfJPbuE",
    "type": "file",
    "title": "A.Knight.of.the.Seven.Kingdoms.S01E02.Hard.Salt.Beef.2160p.CRAV.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.H.265-4kHDHub.Com.mkv",
    "url": "https://drive.google.com/file/d/1iz-BXDY8LGceIgtwAigbkH7FtTfJPbuE/view?usp=drivesdk",
    "color": "bg-[#cdb4db]",
    "poster": "https://image.tmdb.org/t/p/w500/k8yARbD9iYn2nRX2HvsopfKDN2r.jpg",
    "backdrop": null,
    "displayTitle": "A Knight Of The Seven Kingdoms",
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "genre": "TV Series"
  },
  {
    "id": "1pp0Gsr3mgkYZs5s2ANk1OJhwi7ypUXu1",
    "type": "file",
    "title": "3BHK.2025.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1pp0Gsr3mgkYZs5s2ANk1OJhwi7ypUXu1",
    "color": "bg-[#a2d2ff]",
    "poster": "https://image.tmdb.org/t/p/w500/njq3p81KoTVd0lWqGeudId7WwUn.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/kCC8cxu23zctMenwXIS3EC2hJnn.jpg",
    "displayTitle": "3BHK",
    "overview": "A middle-class family battles financial hurdles and personal setbacks while pursuing their dream of owning a home in the bustling city.",
    "releaseDate": "2025-07-04",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "1to-mwzFMW9pLcmIySMP9uthFvpk12OmW",
    "type": "file",
    "title": "3BHK.2025.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1to-mwzFMW9pLcmIySMP9uthFvpk12OmW/view?usp=drivesdk",
    "color": "bg-[#bde0fe]",
    "poster": "https://image.tmdb.org/t/p/w500/njq3p81KoTVd0lWqGeudId7WwUn.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/kCC8cxu23zctMenwXIS3EC2hJnn.jpg",
    "displayTitle": "3BHK",
    "overview": "A middle-class family battles financial hurdles and personal setbacks while pursuing their dream of owning a home in the bustling city.",
    "releaseDate": "2025-07-04",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "1E2mBt9r-NkD07wcOUL-ghmZnD19sD7fB",
    "type": "file",
    "title": "28.Years.Later.The.Bone.Temple.2026.1080p.WEB-DL.Hindi.5.1-English.5.1.ESub.x264-HDHub4u.Ms",
    "url": "https://drive.google.com/drive/folders/1E2mBt9r-NkD07wcOUL-ghmZnD19sD7fB",
    "color": "bg-[#ffafcc]",
    "poster": "https://image.tmdb.org/t/p/w500/kK1BGkG3KAvWB0WMV1DfOx9yTMZ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/hHDNOlATHhre4eZ7aYz5cdyJLik.jpg",
    "displayTitle": "28 Years Later: The Bone Temple",
    "overview": "Dr. Kelson finds himself in a shocking new relationship - with consequences that could change the world as they know it - and Spike's encounter with Jimmy Crystal becomes a nightmare he can't escape.",
    "releaseDate": "2026-01-14",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "1P3idnth1b9WCQBUEP16UAqsVJZvBODMQ",
    "type": "file",
    "title": "28.Years.Later.The.Bone.Temple.2026.1080p.WEB-DL.Hindi.5.1-English.5.1.ESub.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1P3idnth1b9WCQBUEP16UAqsVJZvBODMQ/view?usp=drivesdk",
    "color": "bg-[#ffc8dd]",
    "poster": "https://image.tmdb.org/t/p/w500/kK1BGkG3KAvWB0WMV1DfOx9yTMZ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/hHDNOlATHhre4eZ7aYz5cdyJLik.jpg",
    "displayTitle": "28 Years Later: The Bone Temple",
    "overview": "Dr. Kelson finds himself in a shocking new relationship - with consequences that could change the world as they know it - and Spike's encounter with Jimmy Crystal becomes a nightmare he can't escape.",
    "releaseDate": "2026-01-14",
    "rating": 7.1,
    "genre": "Movies"
  },
  {
    "id": "1tIrCNE6Iv7YGpTY94_C1euuPMq4ZI6D-",
    "type": "file",
    "title": "SAMPLE-Project-Hail.Mary.2026.1080p.V2-iMAX.HDTC.Hindi-Line-English.ORG.x264-HDHub4u.Ms.mkv",
    "url": "https://drive.google.com/file/d/1tIrCNE6Iv7YGpTY94_C1euuPMq4ZI6D-/view?usp=drivesdk",
    "color": "bg-[#90f1ef]",
    "poster": "https://image.tmdb.org/t/p/w500/kWZ7RkvFqxjgmSzveIF4NwOG9qW.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/umtXaHDmICqfgoQGghx11Y3sSCW.jpg",
    "displayTitle": "Project Hail Mary",
    "overview": "Science teacher Ryland Grace wakes up on a spaceship light years from home with no recollection of who he is or how he got there. As his memory returns, he begins to uncover his mission: solve the riddle of the mysterious substance causing the sun to die out. He must call on his scientific knowledge and unorthodox ideas to save everything on Earth from extinction.",
    "releaseDate": "2026-03-15",
    "rating": 8.6,
    "genre": "Movies"
  }
];

export const ALL_SERIES: SeriesEntry[] = [
  {
    "id": "series-one-piece",
    "type": "folder",
    "title": "One Piece",
    "displayTitle": "One Piece",
    "color": "bg-[#cdb4db]",
    "genre": "Anime",
    "poster": "https://image.tmdb.org/t/p/w500/blWCPEqDGLBuLB9u89CxP9ORQP4.jpg",
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1HOrDpwsb4RMUM6wrNYl-iH9Jm5_LfCPG",
        "type": "file",
        "title": "ONE.PIECE.S02E04.BIG.TROUBLE.IN.LITTLE.GARDEN.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1HOrDpwsb4RMUM6wrNYl-iH9Jm5_LfCPG",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1n9PIqcYkjlUbEfX4mV7ApZqg0Sg3piCD",
        "type": "file",
        "title": "ONE.PIECE.S02E04.BIG.TROUBLE.IN.LITTLE.GARDEN.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1n9PIqcYkjlUbEfX4mV7ApZqg0Sg3piCD/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1XIAvAzS3VWXgK26DRwefgZbYdfG2Gfp1",
        "type": "file",
        "title": "ONE.PIECE.S02E05.WAX.ON.WAX.OFF.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1XIAvAzS3VWXgK26DRwefgZbYdfG2Gfp1",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1GRZagfufIqNzlHrE9H3uyrikkhOTAVRU",
        "type": "file",
        "title": "ONE.PIECE.S02E05.WAX.ON.WAX.OFF.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com (1).mkv",
        "url": "https://drive.google.com/file/d/1GRZagfufIqNzlHrE9H3uyrikkhOTAVRU/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1N7zsEWs2JpKMCsGAvla7dUNSLyu93yfO",
        "type": "file",
        "title": "ONE.PIECE.S02E05.WAX.ON.WAX.OFF.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1N7zsEWs2JpKMCsGAvla7dUNSLyu93yfO/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1uSDJQNMhj5O2MTwG19DEQx9wumbOB-X_",
        "type": "file",
        "title": "ONE.PIECE.S02E05.WAX.ON.WAX.OFF.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com (1)",
        "url": "https://drive.google.com/drive/folders/1uSDJQNMhj5O2MTwG19DEQx9wumbOB-X_",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "193Zx-YhWBfPXnIOsRFuWHQl_jycAHjtf",
        "type": "file",
        "title": "ONE.PIECE.S02E06.NAMI.DEEREST.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/193Zx-YhWBfPXnIOsRFuWHQl_jycAHjtf",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1w0zZAH4TuVFqsJkSK28Moh8b08jG9vN2",
        "type": "file",
        "title": "ONE.PIECE.S02E06.NAMI.DEEREST.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1w0zZAH4TuVFqsJkSK28Moh8b08jG9vN2/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1-p3QohyTPizuhXDRZhNzxhSK6ZyJPHyU",
        "type": "file",
        "title": "ONE.PIECE.S02E07.REINDEER.SHAMES.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1-p3QohyTPizuhXDRZhNzxhSK6ZyJPHyU",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1V0Xhkd0aOxkBQ_qR76dlQIgviBHUBN-g",
        "type": "file",
        "title": "ONE.PIECE.S02E07.REINDEER.SHAMES.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1V0Xhkd0aOxkBQ_qR76dlQIgviBHUBN-g/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1YPMm90fv2Vt48MyAVPDRSOknGQY9pBhF",
        "type": "file",
        "title": "ONE.PIECE.S02E08.DEER.AND.LOATHING.IN.DRUM.KINGDOM.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1YPMm90fv2Vt48MyAVPDRSOknGQY9pBhF",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "13badxM69BePNJPJOusfqVtCn9WcGTMA2",
        "type": "file",
        "title": "ONE.PIECE.S02E08.DEER.AND.LOATHING.IN.DRUM.KINGDOM.1080p.NF.WEB-DL.MULTi.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/13badxM69BePNJPJOusfqVtCn9WcGTMA2/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-demon-slayer-kimetsu-no-yaiba-infinity-castle",
    "type": "folder",
    "title": "Demon Slayer Kimetsu No Yaiba Infinity Castle",
    "displayTitle": "Demon Slayer: Kimetsu no Yaiba Infinity Castle",
    "color": "bg-[#a2d2ff]",
    "genre": "Anime",
    "poster": "https://image.tmdb.org/t/p/w500/fWVSwgjpT2D78VUh6X8UBd2rorW.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1RgPyOhN4DRs225BGTlHJqCudII.jpg",
    "overview": "The Demon Slayer Corps are drawn into the Infinity Castle, where Tanjiro, Nezuko, and the Hashira face terrifying Upper Rank demons in a desperate fight as the final battle against Muzan Kibutsuji begins.",
    "releaseDate": "2025-07-18",
    "rating": 8.8,
    "episodes": [
      {
        "id": "1ThQAlpCxrpjf1nepBvtY14H4BJtY9Fo_",
        "type": "file",
        "title": "Demon.Slayer.Kimetsu.No.Yaiba.Infinity.Castle.2025.1080p.WEB-DL.Japanese.AAC2.0.H.264.ESubs-Cassu (4kHDHub.com)",
        "url": "https://drive.google.com/drive/folders/1ThQAlpCxrpjf1nepBvtY14H4BJtY9Fo_",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1AXrRVauFvoTcPAkUw30yeAPnRcGVpLtl",
        "type": "file",
        "title": "Demon.Slayer.Kimetsu.No.Yaiba.Infinity.Castle.2025.1080p.WEB-DL.Japanese.AAC2.0.H.264.ESubs-Cassu (4kHDHub.com).mkv",
        "url": "https://drive.google.com/file/d/1AXrRVauFvoTcPAkUw30yeAPnRcGVpLtl/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-chainsaw-man-the-movie-reze-arc",
    "type": "folder",
    "title": "Chainsaw Man The Movie Reze Arc",
    "displayTitle": "Chainsaw Man - The Movie: Reze Arc",
    "color": "bg-[#ffc8dd]",
    "genre": "Anime",
    "poster": "https://image.tmdb.org/t/p/w500/crBfxNvvsQV3rATX12EuX4W9ECo.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gqTz24ZRsCP6AKjARmEivY7m0cK.jpg",
    "overview": "In a world where devils are born from humanity’s fears, Denji has only ever dreamed of living a simple life, eating good food, finding happiness, and experiencing the warmth of being loved. Then, one rainy afternoon, fate leads him to Reze, a mysterious girl working at a small café. With her disarming smile, playful charm, and unexpected kindness, she offers Denji something he has rarely known—a glimpse of an ordinary life beyond bloodshed and chaos.",
    "releaseDate": "2025-09-19",
    "rating": 8.6,
    "episodes": [
      {
        "id": "1XlTIlKyde6o7AOsXzGx0L4dXhUPw0Ego",
        "type": "file",
        "title": "Chainsaw.Man.The.Movie.Reze.Arc.2025.1080p.AMZN.WEB-DL.Multi.DDP5.1.H.264-4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/1XlTIlKyde6o7AOsXzGx0L4dXhUPw0Ego",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1POyqg7ItuaVVi1eDiA0udIJmd7itEbhJ",
        "type": "file",
        "title": "Chainsaw.Man.The.Movie.Reze.Arc.2025.1080p.AMZN.WEB-DL.Multi.DDP5.1.H.264-4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1POyqg7ItuaVVi1eDiA0udIJmd7itEbhJ/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-harry-potter",
    "type": "folder",
    "title": "Harry Potter",
    "displayTitle": "Harry Potter",
    "color": "bg-[#a2d2ff]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/zqhAvZvEQ51ocWegraztkwAEucN.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/wqN3ZqCQfVYuLFowJ0vBFijcpQH.jpg",
    "overview": "There is nothing special about Harry Potter - at least that's what his Aunt Petunia always says. On his 11th birthday, a letter of admittance to Hogwarts School of Witchcraft and Wizardry opens up a hidden world for Harry: one of fun, friendship and magic. But with this new adventure comes great risk as Harry is forced to face a dangerous enemy from his past.",
    "releaseDate": "2026-12-25",
    "rating": 7.9,
    "episodes": [
      {
        "id": "1lGhLc-2ateSCHM2mRlGeSRTU58-YQ0LN",
        "type": "file",
        "title": "Harry Potter S01E01 1080p AMZN WEB-DL [Hindi-Tamil-Telugu JHS AAC 2.0 + English DDPA 5.1] x264 (DEV1L-4kHdHub).mkv",
        "url": "https://drive.google.com/file/d/1lGhLc-2ateSCHM2mRlGeSRTU58-YQ0LN/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1zWRRxTIrq1WP2-9fC9lCF7hoct35AHci",
        "type": "file",
        "title": "Harry.Potter.and.the.Philosophers.Stone.S01E01.720p.WEB-DL.Hindi.2.0-English.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1zWRRxTIrq1WP2-9fC9lCF7hoct35AHci/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1h_kCHVHVlbCpiGaHwWkGr9qMYyC14stw",
        "type": "file",
        "title": "Harry Potter S01E02 1080p AMZN WEB-DL [Hindi-Tamil-Telugu JHS AAC 2.0 + English DDPA 5.1] x264 (DEV1L-4kHdHub).mkv",
        "url": "https://drive.google.com/file/d/1h_kCHVHVlbCpiGaHwWkGr9qMYyC14stw/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1ak9QRrnU2spDvoDnsXorGarol5VYHa0B",
        "type": "file",
        "title": "Harry.Potter.and.the.Philosophers.Stone.S01E02.720p.WEB-DL.Hindi.2.0-English.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1ak9QRrnU2spDvoDnsXorGarol5VYHa0B/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-panchayat",
    "type": "folder",
    "title": "Panchayat",
    "displayTitle": "Panchayat",
    "color": "bg-[#bde0fe]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/88SrKf1qnkhiCUp4HYkETyWPuoy.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/iZ8EtGAqKWZdRJPzWfFseNfVxjh.jpg",
    "overview": "Panchayat is a comedy-drama, which captures the journey of an engineering graduate Abhishek, who for lack of a better job option joins as secretary of a panchayat office in a remote village of Uttar Pradesh. Stuck between crazy villagers and a difficult village lifestyle Abhishek starts his job with the sole motivation of getting out of there as soon as possible, for which he even prepares for CAT.",
    "releaseDate": "2020-03-05",
    "rating": 8.2,
    "episodes": [
      {
        "id": "152Q74Xkn7dnE9V7P3EV4Y9gxgVr1yOJ_",
        "type": "file",
        "title": "Panchayat.S05E01.1080p.AMZN.WEB-DL.Hindi.DDP5.1.H.264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/152Q74Xkn7dnE9V7P3EV4Y9gxgVr1yOJ_/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1gBqrUGZl60IlqWtOdA_kjCA0QI-xnAAc",
        "type": "file",
        "title": "Panchayat.S05E02.1080p.AMZN.WEB-DL.Hindi.DDP5.1.H.264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1gBqrUGZl60IlqWtOdA_kjCA0QI-xnAAc/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1-r6wag6g7u4xk4ea_TasJqwmzdQlp9Vd",
        "type": "file",
        "title": "Panchayat.S05E03.1080p.AMZN.WEB-DL.Hindi.DDP5.1.H.264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1-r6wag6g7u4xk4ea_TasJqwmzdQlp9Vd/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-indias-got-latent",
    "type": "folder",
    "title": "Indias Got Latent",
    "displayTitle": "India's Got Latent",
    "color": "bg-[#ff70a6]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/8jcdd5HqW4nhF2upVGFS0KJ6hdY.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/3qS74RxSO4K9TaxSSHPHc1vCGFW.jpg",
    "overview": "India's Got Latent is an Indian Hindi comedy talent show hosted by Samay Raina on YouTube. Inspired by the international Got Talent franchise and Kill Tony, it features a wide variety of acts including singing, dancing, magic, and comedy.",
    "releaseDate": "2024-06-14",
    "rating": 9,
    "episodes": [
      {
        "id": "1EUk1Z2WLPC6pbRIvknkunO79AE2qKyOI",
        "type": "file",
        "title": "Indias.Got.Latent.S02E09.NF.Exclusive.Ep.1080p.NF.WEB-DL.Hindi.AAC2.0.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1EUk1Z2WLPC6pbRIvknkunO79AE2qKyOI/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-visionquest",
    "type": "folder",
    "title": "Visionquest",
    "displayTitle": "VisionQuest",
    "color": "bg-[#cdb4db]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/WGyAyBPncfuu8MZhLY9RtfZPM0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/v50p9hearMiu6BlYfp4O7FACmXl.jpg",
    "overview": "With a bounty on his head, Vision must confront his nature and resist Ultron's influence to survive.",
    "releaseDate": "2026-10-13",
    "rating": 8.1,
    "episodes": [
      {
        "id": "1GIwqNG462omTjV_oCNsvY5Aixk1DoCjH",
        "type": "file",
        "title": "VisionQuest.S01E08.Forever.2160p.DSNP.WEB-DL.Multi.DDP5.1.Atmos.VP9-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1GIwqNG462omTjV_oCNsvY5Aixk1DoCjH/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-house-of-the-dragon",
    "type": "folder",
    "title": "House Of The Dragon",
    "displayTitle": "House of the Dragon",
    "color": "bg-[#90f1ef]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/7V0Ebks0GgpKvQ7QbLAIdX5dos4.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/577eXC8wFQT0eUrJcgznSiFPRmk.jpg",
    "overview": "The Targaryen dynasty is at the absolute apex of its power, with more than 15 dragons under their yoke. Most empires crumble from such heights. In the case of the Targaryens, their slow fall begins when King Viserys breaks with a century of tradition by naming his daughter Rhaenyra heir to the Iron Throne. But when Viserys later fathers a son, the court is shocked when Rhaenyra retains her status as his heir, and seeds of division sow friction across the realm.",
    "releaseDate": "2022-08-21",
    "rating": 8.4,
    "episodes": [
      {
        "id": "1jrVLIyL675iza7SX0QzIViiBWeyx3M8S",
        "type": "file",
        "title": "House.of.the.Dragon.S03E02.1080p.CRAV.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.H.265-4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1jrVLIyL675iza7SX0QzIViiBWeyx3M8S/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1g6H-tL_nTnU4hqvkhckGjB4b553ImfnY",
        "type": "file",
        "title": "House.of.the.Dragon.S03E03.1080p.AMZN.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.H.264-4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1g6H-tL_nTnU4hqvkhckGjB4b553ImfnY/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-x-men-97",
    "type": "folder",
    "title": "X-men 97",
    "displayTitle": "X-Men '97",
    "color": "bg-[#a2d2ff]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/2HKBc5UiFw8JrruHq8S1Y7TnlW0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/jIyEmnBrZtl6SEWyBoMO2hZnzMa.jpg",
    "overview": "The X-Men, a band of mutants who use their uncanny gifts to protect a world that hates and fears them, are challenged like never before, forced to face a dangerous and unexpected new future.",
    "releaseDate": "2024-03-20",
    "rating": 8.7,
    "episodes": [
      {
        "id": "1svPOuCgORVUfGKcnyY68kn6iDIxKLzvB",
        "type": "file",
        "title": "X-Men.97.S02E01.Days.of.Past.Future.1080p.DSNP.WEB-DL.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1svPOuCgORVUfGKcnyY68kn6iDIxKLzvB/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "117bTsx6oNB0AC9fQeDji4q-vzUaa8m9p",
        "type": "file",
        "title": "X-Men.97.S02E02.A.Force.to.Be.Reckoned.With.1080p.DSNP.WEB-DL.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/117bTsx6oNB0AC9fQeDji4q-vzUaa8m9p/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1bLC9JvBpQQMwKavy5YRFs-F2dj38DvKv",
        "type": "file",
        "title": "X-Men.97.S02E03.Rise.of.Apocalypse.Part.1.1080p.DSNP.WEB-DL.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1bLC9JvBpQQMwKavy5YRFs-F2dj38DvKv/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1HjLnsg9WPz8iaqdug5o8z03YXXt1cGkK",
        "type": "file",
        "title": "X-Men.97.S02E03.Rise.of.Apocalypse.Part.1.1080p.DSNP.WEB-DL.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1HjLnsg9WPz8iaqdug5o8z03YXXt1cGkK/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1r_A_HPa8Zokm6kO5C34bESLQsj7vMt7e",
        "type": "file",
        "title": "X-Men.97.S02E03.Rise.of.Apocalypse.Part.1.1080p.DSNP.WEB-DL.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1r_A_HPa8Zokm6kO5C34bESLQsj7vMt7e/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-from",
    "type": "folder",
    "title": "From",
    "displayTitle": "From",
    "color": "bg-[#ffafcc]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/pRtJagIxpfODzzb0T0NAvZSzErC.jpg",
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1YgyYVoBh41_stK12dWLNdK5fgDSQyKW0",
        "type": "file",
        "title": "FROM.S04E01.The.Arrival.1080p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1YgyYVoBh41_stK12dWLNdK5fgDSQyKW0/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1XHR7BvuvLfegpfuO5JHU7h6DlPrh-woe",
        "type": "file",
        "title": "FROM.S04E04.Of.Myths.and.Monsters.1080p.MGMP.WEB-DL.English.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1XHR7BvuvLfegpfuO5JHU7h6DlPrh-woe/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1-RNQu9Log50EFq5sL27Jq3FNKezEPJjn",
        "type": "file",
        "title": "FROM.S04E05.What.A.Long.Strange.Trip.Its.Been.2160p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1-RNQu9Log50EFq5sL27Jq3FNKezEPJjn/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1wV9xG4lyQY8S1G45iCCDzuIpUqTO58eW",
        "type": "file",
        "title": "FROM.S04E06.The.Heart.Is.A.Lonely.Hunter.2160p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1wV9xG4lyQY8S1G45iCCDzuIpUqTO58eW/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1Oowz_qB_TZDYbsbPN4u3MlzrQrkRHEBM",
        "type": "file",
        "title": "FROM.S04E06.The.Heart.Is.A.Lonely.Hunter.2160p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1Oowz_qB_TZDYbsbPN4u3MlzrQrkRHEBM/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1LHo8z2ZYBcMJcbjbAvRji9dmk5aG7a74",
        "type": "file",
        "title": "FROM.S04E06.The.Heart.Is.A.Lonely.Hunter.2160p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1LHo8z2ZYBcMJcbjbAvRji9dmk5aG7a74/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "11MEM-2gD1TW8UZhCq_dEMmDqzay4Ohyt",
        "type": "file",
        "title": "FROM.S04E06.The.Heart.Is.A.Lonely.Hunter.1080p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/11MEM-2gD1TW8UZhCq_dEMmDqzay4Ohyt/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1pFunAMu4n8hY7b0GGLLNngfJCS87yRqC",
        "type": "file",
        "title": "FROM.S04E10.If.A.Tree.Falls.In.The.Forest.2160p.MGMP.WEB-DL.English.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1pFunAMu4n8hY7b0GGLLNngfJCS87yRqC/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-widows-bay",
    "type": "folder",
    "title": "Widows Bay",
    "displayTitle": "Widow's Bay",
    "color": "bg-[#ffc8dd]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/5lcxWLVAEICkFpuAiV1aMy7ZZj3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/yx0sfeYOoXol2fjT22SXo9YyviI.jpg",
    "overview": "The mayor of a New England town resolves to turn it into the next tourist hot spot, despite local warnings that it's cursed.",
    "releaseDate": "2026-04-28",
    "rating": 8,
    "episodes": [
      {
        "id": "1B6XtBBdrvZQig6cUrrme7w5vqEdjfNrx",
        "type": "file",
        "title": "Widows.Bay.2026.S01E08.Your.Baggage.1080p.ATV.WEB-DL.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1B6XtBBdrvZQig6cUrrme7w5vqEdjfNrx/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-euphoria",
    "type": "folder",
    "title": "Euphoria",
    "displayTitle": "Euphoria",
    "color": "bg-[#ffde00]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/aJrG7OkoTMPWG5c8opz8a93AZPY.jpg",
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "14gYVSU3Dq5ZFFHn2OAL7WD3_ae2fiGVw",
        "type": "file",
        "title": "Euphoria.S03E07.Rain.or.Shine.1080p.CRAV.WEB-DL.DD5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/14gYVSU3Dq5ZFFHn2OAL7WD3_ae2fiGVw/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-the-boys",
    "type": "folder",
    "title": "The Boys",
    "displayTitle": "The Boys",
    "color": "bg-[#bde0fe]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/in1R2dDc421JxsoRWaIIAqVI2KE.jpg",
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1sj0FEgC5TLSmbhT3O9KdgHuvRK2epGcA",
        "type": "file",
        "title": "The.Boys.S05E02.Teenage.Kix.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1sj0FEgC5TLSmbhT3O9KdgHuvRK2epGcA",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "17zBkrPgRdg9qDyAn6iIovKM0GRW4eYWO",
        "type": "file",
        "title": "The.Boys.S05E02.Teenage.Kix.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/17zBkrPgRdg9qDyAn6iIovKM0GRW4eYWO/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1baklk6Ma246VGl5n1S_EM76852UXUdmb",
        "type": "file",
        "title": "The.Boys.S05E03.Every.One.of.You.Sons.of.Bitches.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1baklk6Ma246VGl5n1S_EM76852UXUdmb/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1GRZy4w6LuMfG0KXEdO-s1pKPjlfFKDhe",
        "type": "file",
        "title": "The.Boys.S05E05.One-Shots.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1GRZy4w6LuMfG0KXEdO-s1pKPjlfFKDhe/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1MkCoaxGzTAT1yIHzmleSFHOOhgJzgcF1",
        "type": "file",
        "title": "The.Boys.S05E05.One-Shots.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1MkCoaxGzTAT1yIHzmleSFHOOhgJzgcF1/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "163EYIIzM-at5MpKs_V7nzHiycyEqWLC-",
        "type": "file",
        "title": "The.Boys.S05E07.The.Frenchman.the.Female.and.the.Man.Called.Mothers.Milk.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/163EYIIzM-at5MpKs_V7nzHiycyEqWLC-/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "18bC6Q7knzT2VOXnDbSVzZf6i-eERvBp_",
        "type": "file",
        "title": "The.Boys.S05E07.The.Frenchman.the.Female.and.the.Man.Called.Mothers.Milk.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/18bC6Q7knzT2VOXnDbSVzZf6i-eERvBp_/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "15iINfwHlbXWjnIvQAcYlz04ayzksUpmQ",
        "type": "file",
        "title": "The.Boys.S05E08.Blood.and.Bone.2160p.AMZN.WEB-DL.DUAL.DDP5.1.Atmos.DV.HDR10+.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/15iINfwHlbXWjnIvQAcYlz04ayzksUpmQ/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-daredevil-born-again",
    "type": "folder",
    "title": "Daredevil Born Again",
    "displayTitle": "Daredevil Born Again",
    "color": "bg-[#ff70a6]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/xDUoAsU8lQHOOoRkFiBuarmACDN.jpg",
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1_IzWGE9-0FpVLfvFMNNmQDe3fnbgtxO_",
        "type": "file",
        "title": "Daredevil.Born.Again.S02E01.The.Northern.Star.2160p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.DV.HDR.H.265-4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/1_IzWGE9-0FpVLfvFMNNmQDe3fnbgtxO_",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1EJWgybcM7H_cPJxMNNRv9iHbY3-tIj8w",
        "type": "file",
        "title": "Daredevil.Born.Again.S02E01.The.Northern.Star.2160p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.DV.HDR.H.265-4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1EJWgybcM7H_cPJxMNNRv9iHbY3-tIj8w/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "16NjZjoE_3FVQBJLOGEZxJni8LWXRhKG8",
        "type": "file",
        "title": "Daredevil.Born.Again.S02E03.The.Scales.and.The.Sword.1080p.DSNP.WEB-DL.Hindi.DDP5.1.Engljsh.DDP5.1.Atmos.H.264-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/16NjZjoE_3FVQBJLOGEZxJni8LWXRhKG8",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1DfBi4qdJxkAIDNt1Swt96aiGhrpOCbNH",
        "type": "file",
        "title": "Daredevil.Born.Again.S02E03.The.Scales.and.The.Sword.1080p.DSNP.WEB-DL.Hindi.DDP5.1.Engljsh.DDP5.1.Atmos.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1DfBi4qdJxkAIDNt1Swt96aiGhrpOCbNH/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1vQm1gIUAxYd80TA33Uyw9W8rUFrPIaEI",
        "type": "file",
        "title": "Daredevil.Born.Again.S02E04.Gloves.Off.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.264-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1vQm1gIUAxYd80TA33Uyw9W8rUFrPIaEI",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1_Ji4-bX9KhlLLlKrI79hFvpL-1nxrXNU",
        "type": "file",
        "title": "Daredevil.Born.Again.S02E04.Gloves.Off.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.264-4kHdHub.Com (1).mkv",
        "url": "https://drive.google.com/file/d/1_Ji4-bX9KhlLLlKrI79hFvpL-1nxrXNU/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1xApM-gX87y4wqokeLeo1hV2NChngq2qf",
        "type": "file",
        "title": "Daredevil.Born.Again.S02E04.Gloves.Off.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1xApM-gX87y4wqokeLeo1hV2NChngq2qf/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1aaCM10apIHWGmCJM8FdSniDzZjJxL8zW",
        "type": "file",
        "title": "Daredevil.Born.Again.S02E04.Gloves.Off.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.264-4kHdHub.Com (1)",
        "url": "https://drive.google.com/drive/folders/1aaCM10apIHWGmCJM8FdSniDzZjJxL8zW",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1hMouvmOWpWNGEmX4NcBGXgBGoBrTic8a",
        "type": "file",
        "title": "Daredevil.Born.Again.S02E05.The.Grand.Design.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1hMouvmOWpWNGEmX4NcBGXgBGoBrTic8a/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1uiKmOHGq1K5XIVBxLNAzdDP17z6sVKZf",
        "type": "file",
        "title": "Daredevil.Born.Again.S02E05.The.Grand.Design.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1uiKmOHGq1K5XIVBxLNAzdDP17z6sVKZf/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1elP6rpt7ajD8UxKS1Qq4Ha6LC3MhNmTp",
        "type": "file",
        "title": "Daredevil.Born.Again.S02E06.Requiem.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1elP6rpt7ajD8UxKS1Qq4Ha6LC3MhNmTp/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1h1cja0yMgout2956FpIODjfOOoPPGfHx",
        "type": "file",
        "title": "Daredevil.Born.Again.S02E07.The.Hateful.Darkness.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1h1cja0yMgout2956FpIODjfOOoPPGfHx/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-invincible",
    "type": "folder",
    "title": "Invincible",
    "displayTitle": "Invincible",
    "color": "bg-[#bde0fe]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/4tblBrslcKSifMVZ3TmtT2ukMor.jpg",
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1TxosnCyukV4WtnNoc0Ld0dYPst6R2YY6",
        "type": "file",
        "title": "Invincible.S04E01.MAKING.THE.WORLD.A.BETTER.PLACE.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1TxosnCyukV4WtnNoc0Ld0dYPst6R2YY6",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1c1iiGb17jCX1hh2oVX0YXY7WNDTo_I9l",
        "type": "file",
        "title": "Invincible.S04E01.MAKING.THE.WORLD.A.BETTER.PLACE.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1c1iiGb17jCX1hh2oVX0YXY7WNDTo_I9l/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1kIpKAEqNqlIchzrDBEnJxPET6FWbcLNv",
        "type": "file",
        "title": "Invincible.S04E02.ILL.GIVE.YOU.THE.GRAND.TOUR.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1kIpKAEqNqlIchzrDBEnJxPET6FWbcLNv",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1q1plkqAbHQt7x494rqQNTFRVjIVnSLJh",
        "type": "file",
        "title": "Invincible.S04E02.ILL.GIVE.YOU.THE.GRAND.TOUR.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1q1plkqAbHQt7x494rqQNTFRVjIVnSLJh/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1CwslLelSVcXs9eJE32XrVlTfxq2QDPEe",
        "type": "file",
        "title": "Invincible.S04E03.I.GOTTA.GET.SOME.AIR.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1CwslLelSVcXs9eJE32XrVlTfxq2QDPEe",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1v2Os7qp1wI93kj4DLVQQTuIy9YcNRf2w",
        "type": "file",
        "title": "Invincible.S04E03.I.GOTTA.GET.SOME.AIR.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1v2Os7qp1wI93kj4DLVQQTuIy9YcNRf2w/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "19DgpraHHHzlq1TJsftj3FJPRQo0cGl31",
        "type": "file",
        "title": "Invincible.S04E04.HURM.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.264-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/19DgpraHHHzlq1TJsftj3FJPRQo0cGl31",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1pLg4_5H7v6paOQIPKxCf-es700fkSmQk",
        "type": "file",
        "title": "Invincible.S04E04.HURM.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1pLg4_5H7v6paOQIPKxCf-es700fkSmQk/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1QeCp-rgCz5ecP7o07JnsnY6kHavFs-1l",
        "type": "file",
        "title": "Invincible.S04E06.YOU.LOOK.HORRIBLE.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.264-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1QeCp-rgCz5ecP7o07JnsnY6kHavFs-1l",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1LfLU7Gnmrm3cbIKq_kvRUPqRHx4kDanH",
        "type": "file",
        "title": "Invincible.S04E06.YOU.LOOK.HORRIBLE.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1LfLU7Gnmrm3cbIKq_kvRUPqRHx4kDanH/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1G-AB-b7nu_c2Mp4zrPeJzaLh3vGc57he",
        "type": "file",
        "title": "Invincible.S04E07.DONT.DO.ANYTHING.RASH.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1G-AB-b7nu_c2Mp4zrPeJzaLh3vGc57he/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-the-sore-a-wife-from-the-future",
    "type": "folder",
    "title": "The Sore A Wife From The Future",
    "displayTitle": "Sore: Istri dari Masa Depan",
    "color": "bg-[#cdb4db]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/wukOWaIn8VXWywiQjjCHlYhimIv.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/cX0BeteF2eCbvpXwvaXAKdjoD8v.jpg",
    "overview": "A young man living alone in Italy faces the mysterious arrival of a woman who claims to be his time-traveling wife from the future.",
    "releaseDate": "2017-02-01",
    "rating": 8.7,
    "episodes": [
      {
        "id": "1L9Q9XvPd_gtc6jD0ac4Mc_RM58Iq4gJV",
        "type": "file",
        "title": "The.Sore.A.Wife.From.The.Future.2025.2160p.LBXD.WEB-DL.AAC5.1.H.264-WADU-4kHdHub",
        "url": "https://drive.google.com/drive/folders/1L9Q9XvPd_gtc6jD0ac4Mc_RM58Iq4gJV",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1kIq6pxaUFRMp44u150Grlf0LiU13kjxM",
        "type": "file",
        "title": "The.Sore.A.Wife.From.The.Future.2025.2160p.LBXD.WEB-DL.AAC5.1.H.264-WADU-4kHdHub.mkv",
        "url": "https://drive.google.com/file/d/1kIq6pxaUFRMp44u150Grlf0LiU13kjxM/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-the-pitt",
    "type": "folder",
    "title": "The Pitt",
    "displayTitle": "The Pitt",
    "color": "bg-[#ffc8dd]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/kvFSpESyBZMjaeOJDx7RS3P1jey.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7Sgo1XdCrIpJpiNsTPMi9vwKSuC.jpg",
    "overview": "The staff of Pittsburgh's Trauma Medical Center work around the clock to save lives in an overcrowded and underfunded emergency department.",
    "releaseDate": "2025-01-09",
    "rating": 8.7,
    "episodes": [
      {
        "id": "12x4emO45TIVhZS8gkQE9t9G9HzulEPCi",
        "type": "file",
        "title": "The.Pitt.S02E01.700.A.M.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.DV.HDR.H.265-4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/12x4emO45TIVhZS8gkQE9t9G9HzulEPCi",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1EW7ia9nZkmrwRBQzeM2wfZLY6EAaumvN",
        "type": "file",
        "title": "The.Pitt.S02E01.700.A.M.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.DV.HDR.H.265-4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1EW7ia9nZkmrwRBQzeM2wfZLY6EAaumvN/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-the-family-man",
    "type": "folder",
    "title": "The Family Man",
    "displayTitle": "The Family Man",
    "color": "bg-[#90f1ef]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/tE1NUJqw9gV6AVjQ1GTK78LbWJ9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eEzKigDI64OomZV6VTJvoPGmVu1.jpg",
    "overview": "The story of a middle-class man who works for a special cell of the National Investigation Agency. While he tries to protect the nation from terrorists, he also has to protect his family from the impact of his secretive, high-pressure, and low paying job.",
    "releaseDate": "2019-09-20",
    "rating": 7.7,
    "episodes": [
      {
        "id": "1ePv9kNnXriBpzIMuZ6kDGEkrUxz3TTJy",
        "type": "file",
        "title": "The.Family.Man.S03E01.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1ePv9kNnXriBpzIMuZ6kDGEkrUxz3TTJy",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1oOooEDGSm7gJINFFpBWkydRKvMQ6OVvg",
        "type": "file",
        "title": "The.Family.Man.S03E01.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1oOooEDGSm7gJINFFpBWkydRKvMQ6OVvg/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "10EUBLCp2Nf2SReOOl6VHPuE-ubDAEmZe",
        "type": "file",
        "title": "The.Family.Man.S03E02.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/10EUBLCp2Nf2SReOOl6VHPuE-ubDAEmZe",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1cxa-kxWMcxrrohzbSaR063KFMIoa6SKR",
        "type": "file",
        "title": "The.Family.Man.S03E02.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1cxa-kxWMcxrrohzbSaR063KFMIoa6SKR/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1KY6-bSL9QvvvpdL4-XxYD5MOY0qSJt9w",
        "type": "file",
        "title": "The.Family.Man.S03E03.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1KY6-bSL9QvvvpdL4-XxYD5MOY0qSJt9w",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1Xr9oDDFkhW9BVFY2jOV-RzKzUrGBHYsg",
        "type": "file",
        "title": "The.Family.Man.S03E03.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1Xr9oDDFkhW9BVFY2jOV-RzKzUrGBHYsg/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1YA-WXaRei4R86_f3AX1I8ormyaPwckG1",
        "type": "file",
        "title": "The.Family.Man.S03E04.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1YA-WXaRei4R86_f3AX1I8ormyaPwckG1",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1FVziXks8mfWfXvhhhervHLpuSIVE_G3O",
        "type": "file",
        "title": "The.Family.Man.S03E04.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1FVziXks8mfWfXvhhhervHLpuSIVE_G3O/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1dylII5JzafZmnOQVsEqsPOZCqoqL7TXk",
        "type": "file",
        "title": "The.Family.Man.S03E05.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1dylII5JzafZmnOQVsEqsPOZCqoqL7TXk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1NeIrjZRT7G-rcLjvcTao1wOkx5msA5rJ",
        "type": "file",
        "title": "The.Family.Man.S03E05.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1NeIrjZRT7G-rcLjvcTao1wOkx5msA5rJ/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "12xppUmo9wLRCw5PSLkw0VM4jO3jOQX-k",
        "type": "file",
        "title": "The.Family.Man.S03E06.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/12xppUmo9wLRCw5PSLkw0VM4jO3jOQX-k",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1a_TAwTqoB4VJwWZnnsJ4uIP7oYj0awaZ",
        "type": "file",
        "title": "The.Family.Man.S03E06.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1a_TAwTqoB4VJwWZnnsJ4uIP7oYj0awaZ/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1z9ZqXq5YVIv6h9w1ZHK_m9jhfXBJVP23",
        "type": "file",
        "title": "The.Family.Man.S03E07.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1z9ZqXq5YVIv6h9w1ZHK_m9jhfXBJVP23",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1W_ds-yO-QTo_6ut4ZJkiDNXlO6hzcv5q",
        "type": "file",
        "title": "The.Family.Man.S03E07.4K-2160p.SDR.AMZN.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1W_ds-yO-QTo_6ut4ZJkiDNXlO6hzcv5q/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-stranger-things",
    "type": "folder",
    "title": "Stranger Things",
    "displayTitle": "Stranger Things",
    "color": "bg-[#cdb4db]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    "overview": "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    "releaseDate": "2016-07-15",
    "rating": 8.5,
    "episodes": [
      {
        "id": "16eSRsEQHSsodzHHxK9sBgHLO7491lWfk",
        "type": "file",
        "title": "Stranger.Things.S05E01.Chapter.One.The.Crawl.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/16eSRsEQHSsodzHHxK9sBgHLO7491lWfk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1jEo5UrNrq955cgsya7NbQbq_Gt1fV9oE",
        "type": "file",
        "title": "Stranger.Things.S05E01.Chapter.One.The.Crawl.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1jEo5UrNrq955cgsya7NbQbq_Gt1fV9oE/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1vAVHUpAuwREH70-x-h5dH14NQCZCflQo",
        "type": "file",
        "title": "Stranger.Things.S05E02.Chapter.Two.The.Vanishing.of.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1vAVHUpAuwREH70-x-h5dH14NQCZCflQo",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1VxFD0hco2JnTF7Cyl9JBwvWQgfxRtadY",
        "type": "file",
        "title": "Stranger.Things.S05E02.Chapter.Two.The.Vanishing.of.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1VxFD0hco2JnTF7Cyl9JBwvWQgfxRtadY/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1Bay0EWGsMPJ8v2HOwifYXWIYqrg8Hgah",
        "type": "file",
        "title": "Stranger.Things.S05E03.Chapter.Three.The.Turnbow.Trap.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1Bay0EWGsMPJ8v2HOwifYXWIYqrg8Hgah",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1418I4xHoOEQ5e0WzXdyTdLrLbUeAjt28",
        "type": "file",
        "title": "Stranger.Things.S05E03.Chapter.Three.The.Turnbow.Trap.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1418I4xHoOEQ5e0WzXdyTdLrLbUeAjt28/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1-YXD2ZozeOz2qEb3EsaI3-Tx7xUTg6Pk",
        "type": "file",
        "title": "Stranger.Things.S05E04.Chapter.Four.Sorcerer.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1-YXD2ZozeOz2qEb3EsaI3-Tx7xUTg6Pk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1AwypyBqju0jX6rg8by_2yuSJYfSNzOyh",
        "type": "file",
        "title": "Stranger.Things.S05E04.Chapter.Four.Sorcerer.2160p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1AwypyBqju0jX6rg8by_2yuSJYfSNzOyh/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1-Ei56UnO9W-SMpyQXbJMPi1D8BlD4A6C",
        "type": "file",
        "title": "Stranger.Things.S05E05.Chapter.Five.Shock.Jock.1080p.NF.WEB-DL.Multi.DDP5.1.H.264-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1-Ei56UnO9W-SMpyQXbJMPi1D8BlD4A6C",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1DNnRPzax5i_ahCiTj41iA0yB10GS8iHP",
        "type": "file",
        "title": "Stranger.Things.S05E05.Chapter.Five.Shock.Jock.1080p.NF.WEB-DL.Multi.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1DNnRPzax5i_ahCiTj41iA0yB10GS8iHP/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1-JAHPrT_48mNE4ntgCVfyCT3nu7xQja8",
        "type": "file",
        "title": "Stranger.Things.S05E06.Chapter.Six.Escape.from.Camazotz.1080p.NF.WEB-DL.Multi.DDP5.1.H.264-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1-JAHPrT_48mNE4ntgCVfyCT3nu7xQja8",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1iyrllOFADISPoBREkjHQLDT-GxczOA0b",
        "type": "file",
        "title": "Stranger.Things.S05E06.Chapter.Six.Escape.from.Camazotz.1080p.NF.WEB-DL.Multi.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1iyrllOFADISPoBREkjHQLDT-GxczOA0b/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-sentenced-to-be-a-hero",
    "type": "folder",
    "title": "Sentenced To Be A Hero",
    "displayTitle": "Sentenced to Be a Hero",
    "color": "bg-[#ffafcc]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/kzyNxTZFcWjkYJU9T9aJ8vXTAFN.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/k8uBEraJWZf9o7oJbaVHrECwvjC.jpg",
    "overview": "In a world where heroism is a punishment, Xylo Forbartz, a condemned goddess killer, battles endless hordes of monstrous abominations as part of Penal Hero Unit 9004. Death is no escape, only a cycle of resurrection and relentless combat. But when Xylo encounters a mysterious new goddess, their unlikely alliance sparks a rebellion that could shatter the chains of eternal punishment.",
    "releaseDate": "2026-01-03",
    "rating": 8.2,
    "episodes": [
      {
        "id": "1Dbsryto3znx4qZcjLp9dD9vVP8fqjCX5",
        "type": "file",
        "title": "Sentenced.to.Be.a.Hero.S01E01.Sentence.Support.Retreat.From.Couveunge.Forest.1080p.AMZN.WEB-DL.Multi.DDP2.0.H.264-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1Dbsryto3znx4qZcjLp9dD9vVP8fqjCX5",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1P_c-M_e_XfMmMg_E5f-kDM49eCSzCMeb",
        "type": "file",
        "title": "Sentenced.to.Be.a.Hero.S01E01.Sentence.Support.Retreat.From.Couveunge.Forest.1080p.AMZN.WEB-DL.Multi.DDP2.0.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1P_c-M_e_XfMmMg_E5f-kDM49eCSzCMeb/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-pluribus",
    "type": "folder",
    "title": "Pluribus",
    "displayTitle": "Pluribus",
    "color": "bg-[#ff70a6]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/z7Nga7Q9IGFWs5OEduY2gGFxnX3.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vNCNUxNHHgP0WsA19hxztUsG3yG.jpg",
    "overview": "The most miserable person on Earth must save the world from happiness.",
    "releaseDate": "2025-11-06",
    "rating": 7.9,
    "episodes": [
      {
        "id": "1hfwzk1fD1t2HeMvxaLceQFIjEWmpE12S",
        "type": "file",
        "title": "Pluribus.S01E01.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1hfwzk1fD1t2HeMvxaLceQFIjEWmpE12S",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "114tTGi4r9v-JGh6LD0NnOfAIxw5ek3OX",
        "type": "file",
        "title": "Pluribus.S01E01.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/114tTGi4r9v-JGh6LD0NnOfAIxw5ek3OX/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1Yu4eQ2l-vL0Ttf-0fsTw_qDGhAKsDM6W",
        "type": "file",
        "title": "Pluribus.S01E02.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1Yu4eQ2l-vL0Ttf-0fsTw_qDGhAKsDM6W",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1xNxCRD6sc62iw03bCC1DKRgoP_8GKLbD",
        "type": "file",
        "title": "Pluribus.S01E02.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1xNxCRD6sc62iw03bCC1DKRgoP_8GKLbD/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1vdKhjxd9ZSs8dysE9tv2fHuFIjXiJaCl",
        "type": "file",
        "title": "Pluribus.S01E03.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1vdKhjxd9ZSs8dysE9tv2fHuFIjXiJaCl",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1pEorJXEvWVsPC_s5eyT9Sspwm-XFX89E",
        "type": "file",
        "title": "Pluribus.S01E03.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1pEorJXEvWVsPC_s5eyT9Sspwm-XFX89E/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1qdsVahidXKR_ONec8ZRu948qx8uB3XUk",
        "type": "file",
        "title": "Pluribus.S01E04.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com",
        "url": "https://drive.google.com/drive/folders/1qdsVahidXKR_ONec8ZRu948qx8uB3XUk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1vv3bGfYs5jrvl7xRAXelAB3yNqv1QViI",
        "type": "file",
        "title": "Pluribus.S01E04.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com.mkv",
        "url": "https://drive.google.com/file/d/1vv3bGfYs5jrvl7xRAXelAB3yNqv1QViI/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1Of9nQePeVV2x2vwQgscDL3zOOEl6kU8_",
        "type": "file",
        "title": "Pluribus.S01E05.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1Of9nQePeVV2x2vwQgscDL3zOOEl6kU8_",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1yGyENTLVhDkvFAOn56Erg6nLH3Q-Pdc6",
        "type": "file",
        "title": "Pluribus.S01E05.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1yGyENTLVhDkvFAOn56Erg6nLH3Q-Pdc6/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1J_FbI9htybvyld80j1juCJGZ9iTRjBug",
        "type": "file",
        "title": "Pluribus.S01E06.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com",
        "url": "https://drive.google.com/drive/folders/1J_FbI9htybvyld80j1juCJGZ9iTRjBug",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1uX8HOYshJxrGjZCyctspe-vlWatkjOZU",
        "type": "file",
        "title": "Pluribus.S01E06.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com.mkv",
        "url": "https://drive.google.com/file/d/1uX8HOYshJxrGjZCyctspe-vlWatkjOZU/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1CXL3lPVtu4Er7SXdaWQUc7R1lDMjTq72",
        "type": "file",
        "title": "Pluribus.S01E07.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1CXL3lPVtu4Er7SXdaWQUc7R1lDMjTq72",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "10snonzKSqWz2aBLNudLxOT_VgTiuX-Sx",
        "type": "file",
        "title": "Pluribus.S01E07.2160p.ATVP.WEB-DL.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/10snonzKSqWz2aBLNudLxOT_VgTiuX-Sx/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1GnPdEDSze6yVDvBSO_wzN-GXwAysSMVN",
        "type": "file",
        "title": "Pluribus.S01E08.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com",
        "url": "https://drive.google.com/drive/folders/1GnPdEDSze6yVDvBSO_wzN-GXwAysSMVN",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1KrrCCarGgB03CJbc8-v8l2qDCrSUOfCe",
        "type": "file",
        "title": "Pluribus.S01E08.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com.mkv",
        "url": "https://drive.google.com/file/d/1KrrCCarGgB03CJbc8-v8l2qDCrSUOfCe/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1rGXqROx8BTr947sLrhi38vG8goMmLgDv",
        "type": "file",
        "title": "Pluribus.S01E09.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com",
        "url": "https://drive.google.com/drive/folders/1rGXqROx8BTr947sLrhi38vG8goMmLgDv",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1e7thzOXSXnf6xXMA_2OjtJQW0-A_LKDI",
        "type": "file",
        "title": "Pluribus.S01E09.2160p.ATVP.WEB-DL.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.com.mkv",
        "url": "https://drive.google.com/file/d/1e7thzOXSXnf6xXMA_2OjtJQW0-A_LKDI/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-peacemaker",
    "type": "folder",
    "title": "Peacemaker",
    "displayTitle": "Peacemaker",
    "color": "bg-[#ffde00]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/yb4F1Oocq8GfQt6iIuAgYEBokhG.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/aJcUU3LMlqMKBi8L3eaxGfAbd4G.jpg",
    "overview": "The continuing story of Peacemaker, a vainglorious superhero/supervillain who believes in peace at any cost — no matter how many people he has to kill. After a miraculous recovery from his duel with Bloodsport, Peacemaker soon discovers that his freedom comes at a price.",
    "releaseDate": "2022-01-13",
    "rating": 8.2,
    "episodes": [
      {
        "id": "1FI2MwW18760hnuK_x1Ll5IMDYllN2Rhr",
        "type": "file",
        "title": "Peacemaker S02E04 2160p CRAV WEB-DL SDR 10bit HEVC [Hindi DDP 2.0 + English DDP Atmos 5.1] x265 (WADU-LUMiX)",
        "url": "https://drive.google.com/drive/folders/1FI2MwW18760hnuK_x1Ll5IMDYllN2Rhr",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "17AKfCMjlIu6MNvhAqfkuynfSwU8u7btm",
        "type": "file",
        "title": "Peacemaker S02E04 2160p CRAV WEB-DL SDR 10bit HEVC [Hindi DDP 2.0 + English DDP Atmos 5.1] x265 (WADU-LUMiX).mkv",
        "url": "https://drive.google.com/file/d/17AKfCMjlIu6MNvhAqfkuynfSwU8u7btm/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1LdNhE4QSAGIBjNNKLOXIKeloPa4yjO5M",
        "type": "file",
        "title": "Peacemaker S02E06 2160p HMAX WEB-DL DV HDR 10bit HEVC [Hindi DDP 2.0 + English DDP Atmos 5.1] x265 (FLUX-LUMiX)",
        "url": "https://drive.google.com/drive/folders/1LdNhE4QSAGIBjNNKLOXIKeloPa4yjO5M",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1uctpGcicoV0dB9xp3JZA6c3eh1eQTJjL",
        "type": "file",
        "title": "Peacemaker S02E06 2160p HMAX WEB-DL DV HDR 10bit HEVC [Hindi DDP 2.0 + English DDP Atmos 5.1] x265 (FLUX-LUMiX).mkv",
        "url": "https://drive.google.com/file/d/1uctpGcicoV0dB9xp3JZA6c3eh1eQTJjL/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "16fsiK_ujyA7Dx4xyoiPNceMBVHtUK-al",
        "type": "file",
        "title": "Peacemaker S02E08 2160p CRAV WEB-DL SDR 10bit HEVC [Hindi DDP 2.0 + English DDP Atmos 5.1] x265 (PrimeFix-LUMiX)",
        "url": "https://drive.google.com/drive/folders/16fsiK_ujyA7Dx4xyoiPNceMBVHtUK-al",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1PH2NsF4iNioR5mKEz6ZImA-elADxpGBL",
        "type": "file",
        "title": "Peacemaker S02E08 2160p CRAV WEB-DL SDR 10bit HEVC [Hindi DDP 2.0 + English DDP Atmos 5.1] x265 (PrimeFix-LUMiX).mkv",
        "url": "https://drive.google.com/file/d/1PH2NsF4iNioR5mKEz6ZImA-elADxpGBL/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-monarch-legacy-of-monsters",
    "type": "folder",
    "title": "Monarch Legacy Of Monsters",
    "displayTitle": "Monarch: Legacy of Monsters",
    "color": "bg-[#ffafcc]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/7LBbaEaLSbqdviBYaSS1rRPMnrs.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/n5FGEUmId87nZAdFiOFmCKXynmT.jpg",
    "overview": "After surviving Godzilla's attack on San Francisco, Cate is shaken yet again by a shocking secret. Amid monstrous threats, she embarks on a globetrotting adventure to learn the truth about her family—and the mysterious organization known as Monarch.",
    "releaseDate": "2023-11-16",
    "rating": 7.7,
    "episodes": [
      {
        "id": "1c88L9fuEZnFWS_ZTYXioT_8VbUrKy55x",
        "type": "file",
        "title": "Monarch.Legacy.of.Monsters.S02E01.Cause.and.Effect.1080p.ATVP.WEB-DL.DDP5.1.Atmos.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1c88L9fuEZnFWS_ZTYXioT_8VbUrKy55x",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1i1rzGCcqAT6CYE-1N8W8_Dz3AnWKm7p6",
        "type": "file",
        "title": "Monarch.Legacy.of.Monsters.S02E01.Cause.and.Effect.1080p.ATVP.WEB-DL.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1i1rzGCcqAT6CYE-1N8W8_Dz3AnWKm7p6/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "12ApdHeMynDxmqoXTm91fIXLMF3k7Awjl",
        "type": "file",
        "title": "Monarch.Legacy.of.Monsters.S02E02.Resonance.1080p.ATVP.WEB-DL.DDP5.1.Atmos.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/12ApdHeMynDxmqoXTm91fIXLMF3k7Awjl",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1Ix_VwVZ64KSucjbb2Rnmd-HXOIVGf4fO",
        "type": "file",
        "title": "Monarch.Legacy.of.Monsters.S02E02.Resonance.1080p.ATVP.WEB-DL.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1Ix_VwVZ64KSucjbb2Rnmd-HXOIVGf4fO/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-it-welcome-to-derry",
    "type": "folder",
    "title": "It Welcome To Derry",
    "displayTitle": "IT: Welcome to Derry",
    "color": "bg-[#cdb4db]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/nyy3BITeIjviv6PFIXtqvc8i6xi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/2fOKVDoc2O3eZmBZesWPuE5kgPN.jpg",
    "overview": "In 1962, amid a spate of unexplained disappearances of local children, a group of misfit friends begin to suspect a long-buried ancient evil lurking. As the kids set out to determine what's really going on, a rising unease prompts several townspeople to work together to restore peace – all while a U.S. military operation seeks to exploit Derry for its own objectives.",
    "releaseDate": "2025-10-26",
    "rating": 8.3,
    "episodes": [
      {
        "id": "1eF9Z2nSD2ggcvMXw_TgRgt9bJngFZGBg",
        "type": "file",
        "title": "IT Welcome to Derry S01E01 2160p CRAV 10bit WEB-DL SDR HEVC [Hindi DDP 2.0 + English DDPA 5.1] H.265 (PFix-Ionicboy)",
        "url": "https://drive.google.com/drive/folders/1eF9Z2nSD2ggcvMXw_TgRgt9bJngFZGBg",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "134H2dlh8vPIMtP7MZ4paC-kh8NIFUvAZ",
        "type": "file",
        "title": "IT Welcome to Derry S01E01 2160p CRAV 10bit WEB-DL SDR HEVC [Hindi DDP 2.0 + English DDPA 5.1] H.265 (PFix-Ionicboy).mkv",
        "url": "https://drive.google.com/file/d/134H2dlh8vPIMtP7MZ4paC-kh8NIFUvAZ/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1V1yTT49CdZzdVtHnGW35GTQp3Ulh3H3-",
        "type": "file",
        "title": "IT - Welcome to Derry S01E02 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (PFix-LUMiX)",
        "url": "https://drive.google.com/drive/folders/1V1yTT49CdZzdVtHnGW35GTQp3Ulh3H3-",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1qkIuNJpZV7427YtRul4pXRoGy_0lAH8-",
        "type": "file",
        "title": "IT - Welcome to Derry S01E02 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (PFix-LUMiX).mkv",
        "url": "https://drive.google.com/file/d/1qkIuNJpZV7427YtRul4pXRoGy_0lAH8-/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1w1rpDLpf0HjYuQ6q6HG6fKnTQ17UXlsJ",
        "type": "file",
        "title": "IT.Welcome.to.Derry.S01E03.720p.WEB-DL.Hindi.2.0-English.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1w1rpDLpf0HjYuQ6q6HG6fKnTQ17UXlsJ",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1MjMKMp8sorOmnCXT-rG71TX6g-bPhuoK",
        "type": "file",
        "title": "IT.Welcome.to.Derry.S01E03.720p.WEB-DL.Hindi.2.0-English.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1MjMKMp8sorOmnCXT-rG71TX6g-bPhuoK/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "16m7wsW1TMBpEd23floL1Q9i1DcNlWym7",
        "type": "file",
        "title": "IT - Welcome to Derry S01E03 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (WADU-LUMiX)",
        "url": "https://drive.google.com/drive/folders/16m7wsW1TMBpEd23floL1Q9i1DcNlWym7",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1oNPRhhMxpmjql0rbeA5mD2a6GeRTayjd",
        "type": "file",
        "title": "IT - Welcome to Derry S01E03 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (WADU-LUMiX).mkv",
        "url": "https://drive.google.com/file/d/1oNPRhhMxpmjql0rbeA5mD2a6GeRTayjd/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "140xy3hCDeitDdSxUQ9fPAyi_L0k3mbGM",
        "type": "file",
        "title": "IT - Welcome to Derry S01E04 REPACK 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (PFix-LUMiX)",
        "url": "https://drive.google.com/drive/folders/140xy3hCDeitDdSxUQ9fPAyi_L0k3mbGM",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "11T4k_1SKZIPbf3E6qQ42JQ1EZ5cSCXQ_",
        "type": "file",
        "title": "IT - Welcome to Derry S01E04 REPACK 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (PFix-LUMiX).mkv",
        "url": "https://drive.google.com/file/d/11T4k_1SKZIPbf3E6qQ42JQ1EZ5cSCXQ_/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "17EK74Rk1xmnBj_22IWZEVB2GnX8ZKKXE",
        "type": "file",
        "title": "IT - Welcome to Derry S01E05 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (PFix-LUMiX)",
        "url": "https://drive.google.com/drive/folders/17EK74Rk1xmnBj_22IWZEVB2GnX8ZKKXE",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1Cd8FIv21rizZxm-rtsSrQcOjxSJixDFj",
        "type": "file",
        "title": "IT - Welcome to Derry S01E05 2160p CRAV WEB-DL 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (PFix-LUMiX).mkv",
        "url": "https://drive.google.com/file/d/1Cd8FIv21rizZxm-rtsSrQcOjxSJixDFj/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1akEXF4wnxcaAW30BihOrWO7GQc2Gy904",
        "type": "file",
        "title": "IT - Welcome to Derry S01E07 2160p HMAX WEB-DL DV HDR 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (NTb-LUMiX)",
        "url": "https://drive.google.com/drive/folders/1akEXF4wnxcaAW30BihOrWO7GQc2Gy904",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1yB9mZVJ96Tb5ICy0dhGuVkm1Sh9SSph1",
        "type": "file",
        "title": "IT - Welcome to Derry S01E07 2160p HMAX WEB-DL DV HDR 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (NTb-LUMiX).mkv",
        "url": "https://drive.google.com/file/d/1yB9mZVJ96Tb5ICy0dhGuVkm1Sh9SSph1/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "12ueF2Dw4fjnX1L_2O3ZyYD-SjVQ_Z5Yl",
        "type": "file",
        "title": "IT - Welcome to Derry S01E08 2160p HMAX WEB-DL DV HDR 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (NTb-LUMiX)",
        "url": "https://drive.google.com/drive/folders/12ueF2Dw4fjnX1L_2O3ZyYD-SjVQ_Z5Yl",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1SFHlxx6wD2YQznvB64JuW0fTUNc-K-4U",
        "type": "file",
        "title": "IT - Welcome to Derry S01E08 2160p HMAX WEB-DL DV HDR 10bit HEVC [Hindi AAC 2.0 + English DDPA 5.1] x265 (NTb-LUMiX).mkv",
        "url": "https://drive.google.com/file/d/1SFHlxx6wD2YQznvB64JuW0fTUNc-K-4U/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-gen-v",
    "type": "folder",
    "title": "Gen V",
    "displayTitle": "Gen V",
    "color": "bg-[#cdb4db]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/tEv842Nd5uMSavURG4aQO1pNtst.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tldMHeR7UnihV5ffrxxM8cDhbtT.jpg",
    "overview": "At America's only college for superheroes, gifted students put their moral boundaries to the test, competing for the university's top ranking, and a chance to join The Seven, Vought International's elite superhero team. When the school's dark secrets come to light, they must decide what kind of heroes they want to become.",
    "releaseDate": "2023-09-28",
    "rating": 7.6,
    "episodes": [
      {
        "id": "1l65LbPVlkRMz3j0cE8H2KRZOgQaIcqv4",
        "type": "file",
        "title": "Gen.V.S02E01.2160p.AMZN.WEB-DL.DDP5.1.H.265-4kHdHub.com",
        "url": "https://drive.google.com/drive/folders/1l65LbPVlkRMz3j0cE8H2KRZOgQaIcqv4",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1q8VFcOP9i50Jh7yvgQC2797s-vuQra9P",
        "type": "file",
        "title": "Gen.V.S02E01.2160p.AMZN.WEB-DL.DDP5.1.H.265-4kHdHub.com.mkv",
        "url": "https://drive.google.com/file/d/1q8VFcOP9i50Jh7yvgQC2797s-vuQra9P/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1gzgO03ki-qHzAUq0J54sc-0Vun5kKo3V",
        "type": "file",
        "title": "Gen.V.S02E02.2160p.AMZN.WEB-DL.DDP5.1.H.265-4kHdHub.com",
        "url": "https://drive.google.com/drive/folders/1gzgO03ki-qHzAUq0J54sc-0Vun5kKo3V",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "17ylqjEbJoUQefnZFZnFZkQxB5v9bvR0G",
        "type": "file",
        "title": "Gen.V.S02E02.2160p.AMZN.WEB-DL.DDP5.1.H.265-4kHdHub.com.mkv",
        "url": "https://drive.google.com/file/d/17ylqjEbJoUQefnZFZnFZkQxB5v9bvR0G/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1mBEYz4mPU71YuZW83TNHGC4LLLzJ8osz",
        "type": "file",
        "title": "Gen.V.S02E03.2160p.AMZN.WEB-DL.DDP5.1.H.265-4kHdHub.com",
        "url": "https://drive.google.com/drive/folders/1mBEYz4mPU71YuZW83TNHGC4LLLzJ8osz",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1zpMc1TpUx6P4vaqQ_uJagFmP704Wx38m",
        "type": "file",
        "title": "Gen.V.S02E03.2160p.AMZN.WEB-DL.DDP5.1.H.265-4kHdHub.com.mkv",
        "url": "https://drive.google.com/file/d/1zpMc1TpUx6P4vaqQ_uJagFmP704Wx38m/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-fallout",
    "type": "folder",
    "title": "Fallout",
    "displayTitle": "Fallout",
    "color": "bg-[#a2d2ff]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/c15BtJxCXMrISLVmysdsnZUPQft.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/coaPCIqQBPUZsOnJcWZxhaORcDT.jpg",
    "overview": "The story of haves and have-nots in a world in which there's almost nothing left to have. 200 years after the apocalypse, the gentle denizens of luxury fallout shelters are forced to return to the irradiated hellscape their ancestors left behind — and are shocked to discover an incredibly complex, gleefully weird, and highly violent universe waiting for them.",
    "releaseDate": "2024-04-10",
    "rating": 8.1,
    "episodes": [
      {
        "id": "1Wzgt9sPMeRpIuU2n8u4WStT2sdvhWJ4r",
        "type": "file",
        "title": "Fallout S01E02 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/1Wzgt9sPMeRpIuU2n8u4WStT2sdvhWJ4r",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1zJnbXIuITB1ygPflzvjuVjX2iFMQQQG0",
        "type": "file",
        "title": "Fallout S01E02 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1zJnbXIuITB1ygPflzvjuVjX2iFMQQQG0/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1kEpVCy46ieiZmvlDUuta-FfbNI1g-3Hm",
        "type": "file",
        "title": "Fallout S01E03 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/1kEpVCy46ieiZmvlDUuta-FfbNI1g-3Hm",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1Yo2rLN5tNB_djAFgN-oq6u5LTo9SQ5zx",
        "type": "file",
        "title": "Fallout S01E03 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1Yo2rLN5tNB_djAFgN-oq6u5LTo9SQ5zx/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1o8pVPQIcsjflYOzKjwVXafeBhgfANngk",
        "type": "file",
        "title": "Fallout S01E04 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/1o8pVPQIcsjflYOzKjwVXafeBhgfANngk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1jYuksihPN7HTwZhDlF_2BY4NxY28iHQC",
        "type": "file",
        "title": "Fallout S01E04 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1jYuksihPN7HTwZhDlF_2BY4NxY28iHQC/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1eaUsONstutRM8ccOSLrkgVcBuKq-itlU",
        "type": "file",
        "title": "Fallout S01E05 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/1eaUsONstutRM8ccOSLrkgVcBuKq-itlU",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "15h5eJmUiZQAY8MAsyoDRqqjw25DIl5wm",
        "type": "file",
        "title": "Fallout S01E05 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/15h5eJmUiZQAY8MAsyoDRqqjw25DIl5wm/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1-glFiQZOm3QapFYOPmRlRKEAUH00fxpI",
        "type": "file",
        "title": "Fallout S01E06 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/1-glFiQZOm3QapFYOPmRlRKEAUH00fxpI",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1VwB1QyBilH2sqA5-5js3JeDzNkLXEjfc",
        "type": "file",
        "title": "Fallout S01E06 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1VwB1QyBilH2sqA5-5js3JeDzNkLXEjfc/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1hLwhyRuNf3ebT8DtOUX0BaYExl2PLT0f",
        "type": "file",
        "title": "Fallout S01E07 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/1hLwhyRuNf3ebT8DtOUX0BaYExl2PLT0f",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1dDYgwKCPe5SPg4CiUiuh_73TrQr2z4tT",
        "type": "file",
        "title": "Fallout S01E07 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1dDYgwKCPe5SPg4CiUiuh_73TrQr2z4tT/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1zbfcOAMusFKE0UdeA6kSbtoaofUbm8Lc",
        "type": "file",
        "title": "Fallout S01E08 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/1zbfcOAMusFKE0UdeA6kSbtoaofUbm8Lc",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1YHBvv9Qu14dhmgjznYtYPdMiG1Uocb3_",
        "type": "file",
        "title": "Fallout S01E08 1080p BluRay [Hindi DDP 5.1 + English DDP 7.1] x264 (BROADCAST-LUMiX) 4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1YHBvv9Qu14dhmgjznYtYPdMiG1Uocb3_/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1PumwXFSRazj7exElY8MEZTuzXeIiVOGi",
        "type": "file",
        "title": "Fallout.S02E01.The.Innovator.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1PumwXFSRazj7exElY8MEZTuzXeIiVOGi",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1x5rmS6B3wfcsSX9TYpu0TFpy3ufC4O17",
        "type": "file",
        "title": "Fallout.S02E01.The.Innovator.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1x5rmS6B3wfcsSX9TYpu0TFpy3ufC4O17/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "13USAmCzWHkJ-kAX3e7H08rUOy4GK1oXj",
        "type": "file",
        "title": "Fallout.S02E02.The.Golden.Rule.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/13USAmCzWHkJ-kAX3e7H08rUOy4GK1oXj",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1Aeve_W8IvyGficc0xgP2OPd5n-wOX73L",
        "type": "file",
        "title": "Fallout.S02E02.The.Golden.Rule.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1Aeve_W8IvyGficc0xgP2OPd5n-wOX73L/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "18BqKuxHB5hu5YCqwy99IIL6jjx2z2XfW",
        "type": "file",
        "title": "Fallout.S02E03.The.Profligate.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/18BqKuxHB5hu5YCqwy99IIL6jjx2z2XfW",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1mNAsu9x0pT4He3SWSXeITMrjhrbLZ0d_",
        "type": "file",
        "title": "Fallout.S02E03.The.Profligate.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1mNAsu9x0pT4He3SWSXeITMrjhrbLZ0d_/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1il85rhhLWSAwAspRuk0QH0M5uYvNmF0L",
        "type": "file",
        "title": "Fallout.S02E04.The.Demon.in.the.Snow.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1il85rhhLWSAwAspRuk0QH0M5uYvNmF0L",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1tsAKlFRk6Vt45XgC-OMAInLvpWuLC-1s",
        "type": "file",
        "title": "Fallout.S02E04.The.Demon.in.the.Snow.2160p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1tsAKlFRk6Vt45XgC-OMAInLvpWuLC-1s/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-a-knight-of-the-seven-kingdoms",
    "type": "folder",
    "title": "A Knight Of The Seven Kingdoms",
    "displayTitle": "A Knight Of The Seven Kingdoms",
    "color": "bg-[#90f1ef]",
    "genre": "TV Series",
    "poster": "https://image.tmdb.org/t/p/w500/k8yARbD9iYn2nRX2HvsopfKDN2r.jpg",
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1lTKLVetmdaGnScVPKPS9qgrak3mW1prc",
        "type": "file",
        "title": "A.Knight.of.the.Seven.Kingdoms.S01E02.Hard.Salt.Beef.2160p.CRAV.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.H.265-4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/1lTKLVetmdaGnScVPKPS9qgrak3mW1prc",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1iz-BXDY8LGceIgtwAigbkH7FtTfJPbuE",
        "type": "file",
        "title": "A.Knight.of.the.Seven.Kingdoms.S01E02.Hard.Salt.Beef.2160p.CRAV.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.H.265-4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1iz-BXDY8LGceIgtwAigbkH7FtTfJPbuE/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1Z1-eooT-x6uoUH1XVs-p-M1bFWdnZKhN",
        "type": "file",
        "title": "A.Knight.of.the.Seven.Kingdoms.S01E03.The.Squire.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1Z1-eooT-x6uoUH1XVs-p-M1bFWdnZKhN",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1NxEyVkp0ZoNB_7zz8I4iGc3gJLMhAUmQ",
        "type": "file",
        "title": "A.Knight.of.the.Seven.Kingdoms.S01E03.The.Squire.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1NxEyVkp0ZoNB_7zz8I4iGc3gJLMhAUmQ/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1xmnNUpkHHIp39WCffY8FpF_WQSl73T0R",
        "type": "file",
        "title": "A.Knight.of.the.Seven.Kingdoms.S01E04.Seven.2160p.MAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1xmnNUpkHHIp39WCffY8FpF_WQSl73T0R",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1bhdBvsXs-p6u_1fdzNnT5k82ijBsCXS5",
        "type": "file",
        "title": "A.Knight.of.the.Seven.Kingdoms.S01E04.Seven.2160p.MAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1bhdBvsXs-p6u_1fdzNnT5k82ijBsCXS5/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "11IQbiKwppfTDlWg5g7Bgum7rAEPB3X_y",
        "type": "file",
        "title": "A.Knight.of.the.Seven.Kingdoms.S01E05.In.the.Name.of.the.Mother.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/11IQbiKwppfTDlWg5g7Bgum7rAEPB3X_y",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "13d8a6ZHjh63-amUNuwR50PBVsGX-K8qK",
        "type": "file",
        "title": "A.Knight.of.the.Seven.Kingdoms.S01E05.In.the.Name.of.the.Mother.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/13d8a6ZHjh63-amUNuwR50PBVsGX-K8qK/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1Ebocv2W7cPTF8zkVWOi6J0HNEAnpZ1Pp",
        "type": "file",
        "title": "A.Knight.of.the.Seven.Kingdoms.S01E06.The.Morrow.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1Ebocv2W7cPTF8zkVWOi6J0HNEAnpZ1Pp",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "15o1HMwKwe76QBDu6ydMykxgIo8aascbg",
        "type": "file",
        "title": "A.Knight.of.the.Seven.Kingdoms.S01E06.The.Morrow.2160p.HMAX.WEB-DL.Hindi.AAC2.0.English.DDP5.1.Atmos.DV.HDR.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/15o1HMwKwe76QBDu6ydMykxgIo8aascbg/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-frankenstein-the-reborn-cut",
    "type": "folder",
    "title": "Frankenstein The Reborn Cut",
    "displayTitle": "Frankenstein: The Reborn Cut",
    "color": "bg-[#90f1ef]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/7fsi4J7OFpz9PqGU9oYulVeqSNV.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7toYuoqiJ7FAYd0QEKKeMxFa6I1.jpg",
    "overview": "Frankenstein: The Reborn Cut is director Guillermo del Toro's extended version of his 2025 adaptation of *Frankenstein*, centered on a brilliant scientist destroyed by his own creation and on the conflict between creator and creature, father and son.",
    "releaseDate": "2026-10-27",
    "rating": null,
    "episodes": [
      {
        "id": "1fYbSzvCXZLRheETi9qK4UPKxi45ozp05",
        "type": "file",
        "title": "Frankenstein.The.Reborn.Cut.2026.1080p.NF.WEB-DL.Hindi.DDP5.1.Atmos-English.DDP5.1.Atmos.HDR-DV.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1fYbSzvCXZLRheETi9qK4UPKxi45ozp05/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1WziG-KNBioTo8Gk7CGRdu-I6CAcs9sZq",
        "type": "file",
        "title": "Frankenstein.2025.1080p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.264-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1WziG-KNBioTo8Gk7CGRdu-I6CAcs9sZq",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "14dSCkL4odYZSoQ7BD8mZ2hnm149S56Ja",
        "type": "file",
        "title": "Frankenstein.2025.1080p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/14dSCkL4odYZSoQ7BD8mZ2hnm149S56Ja/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-khiladi-786",
    "type": "folder",
    "title": "Khiladi 786",
    "displayTitle": "Khiladi 786",
    "color": "bg-[#ff70a6]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/3chNHVi7j0jmUvJ1k7n2EYPfFmC.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/rhk371OPZApJHQzKfXQBs0twK61.jpg",
    "overview": "A father who runs a marriage bureau believes that his son is a failure in life. In order to prove him wrong, his son takes on the task of finding a match for a gangster's sister.",
    "releaseDate": "2012-12-07",
    "rating": 4.9,
    "episodes": [
      {
        "id": "1lFZmwQFkbVUqI-lxoO3L-dBNjvQ5WCil",
        "type": "file",
        "title": "Khiladi.786.2012.1080p.Hindi.BluRay.5.1.ESub.x264-HDHub4u.Tv.mkv",
        "url": "https://drive.google.com/file/d/1lFZmwQFkbVUqI-lxoO3L-dBNjvQ5WCil/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-dune-part-three",
    "type": "folder",
    "title": "Dune-part Three",
    "displayTitle": "Dune: Part Three",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/d43fvHQsIMa4kpyhKXw0haEJIvI.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/i5E9H7Ik0u61ylDDTbmUpTL3Yw.jpg",
    "overview": "Nearly two decades after he seized control of the Imperium, Paul Atreides is now a ruthless Emperor, and must face the consequences of his reign as old allies return, terrifying new threats emerge, and betrayal lurks in every shadow. Haunted by visions of Imperial collapse and the reappearance of his long-lost love, Paul is drawn into a sweeping conspiracy, with Chani at the heart of its unfolding mystery. As enemies close in, Paul must confront the true cost of power and the fate of those he loves the most.",
    "releaseDate": "2026-12-15",
    "rating": 7.4,
    "episodes": [
      {
        "id": "17ppYYn_8LuFWSC_R2lv-8mQVEur64oOe",
        "type": "file",
        "title": "Dune-Part.Three.2026.720p.HDTC.Hindi-CLEAN.x264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/17ppYYn_8LuFWSC_R2lv-8mQVEur64oOe/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-sample-avengers-doomsday",
    "type": "folder",
    "title": "Sample-avengers-doomsday",
    "displayTitle": "Sample-avengers-doomsday",
    "color": "bg-[#cdb4db]",
    "genre": "Movies",
    "poster": null,
    "backdrop": null,
    "overview": "",
    "releaseDate": "2026-01-01",
    "rating": null,
    "episodes": [
      {
        "id": "1huhQTCt8Vj0zAbaW4suRaKc-HtXA_Qem",
        "type": "file",
        "title": "SAMPLE-Avengers-Doomsday.2026.1080p.WEBRip.HI-TA-TE.LiNE-ENG.5.1.ESub.x264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1huhQTCt8Vj0zAbaW4suRaKc-HtXA_Qem/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1G4NUa8IvKlO0VOAqWEDWFdwW6CHEA-ls",
        "type": "file",
        "title": "Avengers-Doomsday.2026.1080p.WEBRip.HI-TA-TE.LiNE-ENG.5.1.ESub.x264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1G4NUa8IvKlO0VOAqWEDWFdwW6CHEA-ls/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-la-bola-negra",
    "type": "folder",
    "title": "La Bola Negra",
    "displayTitle": "LA BOLA NEGRA",
    "color": "bg-[#a2d2ff]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/jT5SR5qc9KvVg7HUEmjMWEUYMce.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/wM4LLukeBIfhjn7LcVP6VIced4p.jpg",
    "overview": "The intertwined lives of three men in three different eras, three lives intimately linked by sexuality and desire, pain, and legacy.",
    "releaseDate": "2026-09-25",
    "rating": 7.8,
    "episodes": [
      {
        "id": "1622e7hLuq2Rsr3E5wiBsYP7zShjttzB3",
        "type": "file",
        "title": "LA.BOLA.NEGRA.2026.1080p.NF.WEB-DL.Es-Es.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1622e7hLuq2Rsr3E5wiBsYP7zShjttzB3/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-ene-repeat",
    "type": "folder",
    "title": "Ene Repeat",
    "displayTitle": "ENE Repeat",
    "color": "bg-[#bde0fe]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/qMBlRfQNusaUhhBAIcHmforVTW5.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/emoRIi1MdtinzkHBGxCZoQRmRh.jpg",
    "overview": "After their second film flops, four friends reunite to make another, but clashing egos and mounting responsibilities threaten their friendship and dreams.",
    "releaseDate": "2026-11-18",
    "rating": 7.2,
    "episodes": [
      {
        "id": "1Id53Q7IJTQg3merfbyB-Yy7bOnt9NbPs",
        "type": "file",
        "title": "ENE.Repeat.2026.1080p.WEB-DL.Hindi.5.1-Telugu.5.1.ESub.x264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1Id53Q7IJTQg3merfbyB-Yy7bOnt9NbPs/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-scene",
    "type": "folder",
    "title": "Scene",
    "displayTitle": "Scene",
    "color": "bg-[#ffafcc]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/1vjVJKpdT6gha7cpkmDJODpk8mU.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/uCWVDfnITA1vemQ3WlPAafg4F5n.jpg",
    "overview": "Inbaraj, a police officer, is forced to come back from retirement when a new case resembles one he closed years ago. This time, he must solve it with a chaotic and troublesome team. As they struggle to work together and deal with the twists and turns of the case, the investigation takes them on a chaotic and unpredictable ride.",
    "releaseDate": "2026-11-05",
    "rating": 7.8,
    "episodes": [
      {
        "id": "1pdg4Hw-BLsyLRq56ATa_JBKeQZZMFiHD",
        "type": "file",
        "title": "Scene.2026.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1pdg4Hw-BLsyLRq56ATa_JBKeQZZMFiHD/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1to_XIWXcnhpfGB-Ue7vV8oR_aMc7RgA7",
        "type": "file",
        "title": "Scene.2026.720p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1to_XIWXcnhpfGB-Ue7vV8oR_aMc7RgA7/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "10gnUCTgQ0GRACGPUxhxRVvMmS6PdZRBh",
        "type": "file",
        "title": "Scene.2026.1080p.HEVC.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x265-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/10gnUCTgQ0GRACGPUxhxRVvMmS6PdZRBh/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1Gr3ZaMwwkuRN8eP3RxyVeZfnxEmuOMGo",
        "type": "file",
        "title": "Scene.2026.1080p.NF.WEB-DL.Hindi-Multi.DDP5.1.ESub.x264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1Gr3ZaMwwkuRN8eP3RxyVeZfnxEmuOMGo/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-spider-man-brand-new-day",
    "type": "folder",
    "title": "Spider-man Brand New Day",
    "displayTitle": "Spider-Man: Brand New Day",
    "color": "bg-[#ffc8dd]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/bjiS5ipwxb9JFy3XRRN4OAilSeX.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/r08LxMJCbf1SiJIWeyH9aJmdqwC.jpg",
    "overview": "Fighting crime full-time as Spider-Man in a world that doesn't remember him—and the pressure of seeing his old friends move on without him—sparks a change in Peter Parker he may not have the power to control. But that transformation might also be the only thing that can stop a shocking new threat to the city and those he loves - a powerful villain no one can even see.",
    "releaseDate": "2026-07-29",
    "rating": 8.4,
    "episodes": [
      {
        "id": "15GhjTRJ-xsliddnQ78SEfPiv8ChjkFp_",
        "type": "file",
        "title": "Spider-Man.Brand.New.Day.Extended.Cut.2026.1080p.NF.WEB-DL.MULTi.DDP5.1-AAC5.1.AV1-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/15GhjTRJ-xsliddnQ78SEfPiv8ChjkFp_/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-dorothy",
    "type": "folder",
    "title": "Dorothy",
    "displayTitle": "Dorothy",
    "color": "bg-[#90f1ef]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/o3r5DmWhOKdFmeIUoRJj4CvCqOP.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9jAEEcLJNsDd6PM1dD5WFZJeunA.jpg",
    "overview": "In rural Tamil Nadu, two inseparable childhood friends navigate a world shaped by caste, violence and toxic masculinity, until a compassionate woman enters their lives and quietly challenges the social order around them.",
    "releaseDate": "2026-09-25",
    "rating": 7.9,
    "episodes": [
      {
        "id": "1QxPyBUqcjcVarhhqIrkZyP7E12bv9GEX",
        "type": "file",
        "title": "Dorothy.2026.720p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1QxPyBUqcjcVarhhqIrkZyP7E12bv9GEX/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-digger",
    "type": "folder",
    "title": "Digger",
    "displayTitle": "Digger",
    "color": "bg-[#ff70a6]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/1ATXKrIPJyKNwnJ6lcG088Sa6zi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/pZAcSPLxpYN42kCHUD8rpyyotRC.jpg",
    "overview": "The most powerful man in the world embarks on a frantic mission to prove he is humanity's savior before the disaster he's unleashed destroys everything.",
    "releaseDate": "2026-09-28",
    "rating": 7.3,
    "episodes": [
      {
        "id": "1J8sHF8zb-2voisu6zKaW0lcGhayOZHQ1",
        "type": "file",
        "title": "Digger.2026.1080p.10Bit.English.WEB-DL.5.1.HEVC.ESub.x265-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1J8sHF8zb-2voisu6zKaW0lcGhayOZHQ1/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1BW0sZHkJRm0AhZU_HUiRlbQwjgcNlnRY",
        "type": "file",
        "title": "Digger.2026.1080p.AMZN.WEB-DL.English.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1BW0sZHkJRm0AhZU_HUiRlbQwjgcNlnRY/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-aakasam-lo-oka-tara",
    "type": "folder",
    "title": "Aakasam Lo Oka Tara",
    "displayTitle": "Aakasamlo Oka Tara",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/tN7NLrqxwhDsAgXuJSMg3CPmtTj.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7lprnGJoCmYKaD0Bk5ujodb6YDB.jpg",
    "overview": "A girl from a remote village dreams of becoming an astronaut and wishes to defy the odds and doubts from those around her.",
    "releaseDate": "2026-11-20",
    "rating": 8.2,
    "episodes": [
      {
        "id": "1To3q2WoI2nYDswN7wSSNtX_UFubHhru_",
        "type": "file",
        "title": "Aakasam.Lo.Oka.Tara.2026.1080p.HEVC.WEB-DL.Hindi.5.1-Telugu.5.1.ESub.x265-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1To3q2WoI2nYDswN7wSSNtX_UFubHhru_/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1lT7VTK6w7ZxoDfNUZfz2ACZw7dsBNMCn",
        "type": "file",
        "title": "Aakasam.Lo.Oka.Tara.2026.1080p.NF.WEB-DL.MULTi.DDP5.1.H.264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1lT7VTK6w7ZxoDfNUZfz2ACZw7dsBNMCn/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-club-kid",
    "type": "folder",
    "title": "Club Kid",
    "displayTitle": "Club Kid",
    "color": "bg-[#cdb4db]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/o1qMU0ZB5XDX8IXJFFu3AkhOqjh.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/m5zcXuV4qR9fBgXjPndLIPOcasF.jpg",
    "overview": "A hard-partying New York City club promoter sees his whirlwind lifestyle upended by the arrival of the 10-year-old son he never knew he had.",
    "releaseDate": "2026-11-04",
    "rating": 7.6,
    "episodes": [
      {
        "id": "14nh6O8OEv_Hf8599NH3sB1S40yoQQb1f",
        "type": "file",
        "title": "Club.Kid.2026.1080p.AMZN.WEB-DL.English.DDP.5.1.x264-4kHDHub.com.mkv",
        "url": "https://drive.google.com/file/d/14nh6O8OEv_Hf8599NH3sB1S40yoQQb1f/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-ray-gunn",
    "type": "folder",
    "title": "Ray Gunn",
    "displayTitle": "Ray Gunn",
    "color": "bg-[#bde0fe]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/rpP29aOKpHy1FhX8OZQdUICEs2j.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/16Ofd22lSAlOxnKPffIuJiUrBm.jpg",
    "overview": "In Metropia, a gigantic city in an alternate future as seen from 1939, private eye Raymond Gunn is drawn into a case involving aliens, murder and a multimedia star named Venus Nova.",
    "releaseDate": "2026-12-02",
    "rating": 7.8,
    "episodes": [
      {
        "id": "1njyhCGCUnsPMCLWgOyMHbd8ljEd9s5y_",
        "type": "file",
        "title": "Ray.Gunn.2026.1080p.NF.WEB-DL.Multi.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1njyhCGCUnsPMCLWgOyMHbd8ljEd9s5y_/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-proxies",
    "type": "folder",
    "title": "Proxies",
    "displayTitle": "Proxies",
    "color": "bg-[#ffafcc]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/3WZXLIvgxsz2S9DcGEgsg4mYa5l.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/o8lwVSOsDpSrnxPi3C10lx1bPj3.jpg",
    "overview": "A man walks into a police station with a confession, but soon reveals a larger scheme that sets off a twisted game connected to an impossible murder.",
    "releaseDate": "2026-12-11",
    "rating": 7.8,
    "episodes": [
      {
        "id": "11ev_Y7rIGP0oTekoPh-27pt1GDYhnfVI",
        "type": "file",
        "title": "Proxies.2027.2160p.NF.WEB-DL.MULTi.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/11ev_Y7rIGP0oTekoPh-27pt1GDYhnfVI/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-o-m-operation-mole",
    "type": "folder",
    "title": "O M-operation Mole",
    "displayTitle": "O.M: Operation Mole",
    "color": "bg-[#ffc8dd]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/gWWedXJXLrEaKCTrC4nMPPumDSb.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/j5jCctDZAN1uV0NJGnikQ9O38kr.jpg",
    "overview": "Set across the temple corridors of Tirupati and Tiruvannamalai, an elite undercover operative infiltrates a sprawling transnational red sanders syndicate. As criminal politics escalate, a covert task force launches Operation Mole to dismantle the cartel from within.",
    "releaseDate": "2026-11-19",
    "rating": 7.4,
    "episodes": [
      {
        "id": "1T2zihxrba6x-dcmDsSlV3AxwkWldFzsn",
        "type": "file",
        "title": "O.M-Operation.Mole.2026.1080p.NF.WEB-DL.Hindi-Multi.DDP5.1.ESub.x264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1T2zihxrba6x-dcmDsSlV3AxwkWldFzsn/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-i-play-rocky",
    "type": "folder",
    "title": "I Play Rocky",
    "displayTitle": "I Play Rocky",
    "color": "bg-[#90f1ef]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/dvIH9e3WyiyRwFaZF6D8k3FBJgp.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1lnnjBCRLZzKRhQipK5zm61YkPe.jpg",
    "overview": "An unknown actor with an unshakable belief that he wasn't just meant to write Rocky—he was meant to be Rocky Balboa. Told \"no\" at every turn, Sylvester Stallone bets everything on himself, refusing to let anyone else play the lead against seemingly impossible odds. The result is the ultimate underdog story behind the ultimate underdog movie.",
    "releaseDate": "2026-11-06",
    "rating": 8.2,
    "episodes": [
      {
        "id": "12337HW3gIFQ9yWpdig_XONpgiwQkPK2j",
        "type": "file",
        "title": "I.Play.Rocky.2026.2160p.iTunes.WEB-DL.DoVi.HDR.English.DDP.5.1.Atmos.x265-4kHDHub.com.mkv",
        "url": "https://drive.google.com/file/d/12337HW3gIFQ9yWpdig_XONpgiwQkPK2j/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-baththa",
    "type": "folder",
    "title": "Baththa",
    "displayTitle": "Baththa",
    "color": "bg-[#ff70a6]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/A1lp9gdy1kr3HtmNBUPGxSydiBJ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/5sBnZMT1aJ6cBvehKOzOOLdI6bz.jpg",
    "overview": "In 1986 Madras, a timid eight-year-old boy accidentally traps a feared gangster inside a deserted school toilet. As the gangster is forced to confront hunger, loneliness and his own vulnerability, an unlikely bond begins to grow between the two.",
    "releaseDate": "2026-10-01",
    "rating": 8.3,
    "episodes": [
      {
        "id": "1cWuxXZkNhmdEa8PHGcws1U6RMXjRPwof",
        "type": "file",
        "title": "Baththa.2026.720p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1cWuxXZkNhmdEa8PHGcws1U6RMXjRPwof/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1xMxFqncYBm4Adg8ApceMBZlvnVcyYnH1",
        "type": "file",
        "title": "Baththa.2026.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1xMxFqncYBm4Adg8ApceMBZlvnVcyYnH1/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-heart-of-the-beast",
    "type": "folder",
    "title": "Heart Of The Beast",
    "displayTitle": "Heart of the Beast",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/6sYemVUn79UPKz1ZsSG6kPU4RVy.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/yE766yhgg98tKwTKd8CyNvAtmn6.jpg",
    "overview": "After a harrowing plane crash, Special Forces officer James Belmont and his combat dog, Odin, find themselves stranded deep in the Alaskan wilderness. Together, they are forced into a brutal fight for survival against the elements.",
    "releaseDate": "2026-09-23",
    "rating": 7.9,
    "episodes": [
      {
        "id": "1XCjUFXD7ejVYxoMR4dl-sXgmtNVALeoI",
        "type": "file",
        "title": "Heart.of.the.Beast.2026.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.AV1-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1XCjUFXD7ejVYxoMR4dl-sXgmtNVALeoI/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-wildwood",
    "type": "folder",
    "title": "Wildwood",
    "displayTitle": "Wildwood",
    "color": "bg-[#cdb4db]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/snFM00mpNAfUzUtkdEW0uDEvXA0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/cf7cL3raEGYTGa3qT8LOas7QWgN.jpg",
    "overview": "Prue and her classmate Curtis are drawn into a magical forest filled with enchanted creatures, loyal allies, and formidable adversaries as they embark on a desperate quest to rescue Prue's abducted baby brother from a murder of crows led by a mysterious woman named Alexandra.",
    "releaseDate": "2026-10-22",
    "rating": 8.2,
    "episodes": [
      {
        "id": "18IkLWGDVQZ5OftxBSAnuqaMzcXc8QMJw",
        "type": "file",
        "title": "Wildwood.2026.1080p.iT.WEB-DL.DDP5.1.Atmos.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/18IkLWGDVQZ5OftxBSAnuqaMzcXc8QMJw/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1ssoMjIsrZXwbRkRDJwFtWLdZkE7Swfrb",
        "type": "file",
        "title": "Wildwood.2026.1080p.iT.WEB-DL.DDP5.1.Atmos.DV.HDR10P.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1ssoMjIsrZXwbRkRDJwFtWLdZkE7Swfrb/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-clayface",
    "type": "folder",
    "title": "Clayface",
    "displayTitle": "Clayface",
    "color": "bg-[#a2d2ff]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/9l1NuFjel2j89hiuiJbsxfblqjy.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/egKlexikp6Gty2xgd7TacPnS3oF.jpg",
    "overview": "Matt Hagen's meteoric rise from Gotham street kid to Hollywood leading man is tragically cut short when a local crime boss's actions leave him horribly disfigured. Abandoned by his team and with nothing left, Matt seeks out a cutting edge treatment that miraculously returns him to his former self… but also unexpectedly affects his grip on reality, spiraling him down a destructive path of all-consuming revenge.",
    "releaseDate": "2026-10-19",
    "rating": 7.7,
    "episodes": [
      {
        "id": "1tzB16KpYK8l4AEo_fNpn_HPMBZC9Tj5w",
        "type": "file",
        "title": "Clayface.2026.1080p.WEB-DL.Hindi.5.1-English.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1tzB16KpYK8l4AEo_fNpn_HPMBZC9Tj5w/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1lrASgVrl2Cnz88S3Wofj34hDR8UEw0d7",
        "type": "file",
        "title": "Clayface.2026.1080p.AMZN.WEB-DL.Hindi.DDP5.1.English.DDP.5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1lrASgVrl2Cnz88S3Wofj34hDR8UEw0d7/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-you-can-see-everything",
    "type": "folder",
    "title": "You Can See Everything",
    "displayTitle": "You Can See Everything",
    "color": "bg-[#ffafcc]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/1CfIdJEAm3m1bgZ0jgjmZRxiCi5.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9rPqDhrZu82mI3ckisMWIKKJod8.jpg",
    "overview": "Thirty-four days before she's sent to prison, notorious Silicon Valley founder Elizabeth Holmes invites a skeptical film crew to document her every move. What begins as an intimate portrait of an enigmatic felon becomes a mind-bending three-year journey into the abyss.",
    "releaseDate": "2026-10-16",
    "rating": 8.2,
    "episodes": [
      {
        "id": "1xOPi70WIeKd0I8IuYTbWNT_s9EQcZK8h",
        "type": "file",
        "title": "You.Can.See.Everything.2026.1080p.AMZN.WEB-DL.English.DDP.5.1.x264-4kHDHub.com.mkv",
        "url": "https://drive.google.com/file/d/1xOPi70WIeKd0I8IuYTbWNT_s9EQcZK8h/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-last-man-in-tower",
    "type": "folder",
    "title": "Last Man In Tower",
    "displayTitle": "Last Man in Tower",
    "color": "bg-[#ffc8dd]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/8PHu0eeZABZCT0HrX79UoDAHivi.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/A9O4E94jK0vbQne8us5OmoOnelz.jpg",
    "overview": "Masterji is a retired schoolteacher whose refusal to go along with those around him places him in direct conflict with his own community. His act of quiet resistance ripples outward, throwing into relief the choices and compromises of neighbors – including Mrs. Puri – as an offer of change tests what each of them is willing to hold on to.",
    "releaseDate": "2026-09-11",
    "rating": 6.8,
    "episodes": [
      {
        "id": "14AbOde_NGhmorgh7Nb2_XYd6IeUNSBfp",
        "type": "file",
        "title": "Last.Man.In.Tower.2026.1080p.ZEE5.WEB-DL.Hindi.DDP5.1.H.264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/14AbOde_NGhmorgh7Nb2_XYd6IeUNSBfp/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1o-qZd97jLkHa_SWpJ4r8UlD7fUjXla-J",
        "type": "file",
        "title": "Last.Man.In.Tower.2026.4K.2160p.SDR.ZEE5.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1o-qZd97jLkHa_SWpJ4r8UlD7fUjXla-J/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-vibe",
    "type": "folder",
    "title": "Vibe",
    "displayTitle": "Vibe",
    "color": "bg-[#90f1ef]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/y6S1EYJvM8r2kz11RmPa72XLe8S.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/40Ta26H37lc67c5HXjD8TyDo3CM.jpg",
    "overview": "A clueless slacker and his by-the-book best friend -- two men who can barely manage their own lives -- find the fate of the nation in their hands when they accidentally stumble into a terrorist conspiracy.",
    "releaseDate": "2026-09-17",
    "rating": 6.6,
    "episodes": [
      {
        "id": "1TO_C5-mCvGwBzWHvHu19Tk4bIZ7RFVrG",
        "type": "file",
        "title": "Vibe.2026.1080p.Hindi.DS4K.WEB-DL.5.1.ESub.x264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1TO_C5-mCvGwBzWHvHu19Tk4bIZ7RFVrG/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-jailer-2",
    "type": "folder",
    "title": "Jailer-2",
    "displayTitle": "Jailer 2",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/upwdEyhhYZ7pT2hD535fr2MGfpx.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/uxGoKyTnXylK5M4z1hyyaWbmBV7.jpg",
    "overview": "When a dangerous syndicate threatens his family, retired jailer Tiger Muthuvel Pandian goes undercover as a driver to battle enemies from the shadows.",
    "releaseDate": "2026-10-14",
    "rating": 7.5,
    "episodes": [
      {
        "id": "1mFRvBNRGdepi85o2TtEfF7aog1JAH43D",
        "type": "file",
        "title": "Jailer-2.2026.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1mFRvBNRGdepi85o2TtEfF7aog1JAH43D/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1cDYTAwUVgrqPyyCD24LXW1iASWICjq5b",
        "type": "file",
        "title": "Jailer-2.2026.4K-2160p.SDR.AMZN.WEB-DL.Hindi-Multi.DDP5.1.HEVC.ESub.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1cDYTAwUVgrqPyyCD24LXW1iASWICjq5b/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-the-odyssey",
    "type": "folder",
    "title": "The Odyssey",
    "displayTitle": "The Odyssey",
    "color": "bg-[#a2d2ff]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/5rhTDKUhPYvpdQIijFIs5VoWsON.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/iDiTY1wA35YWzTmXLTtqaxtN6tc.jpg",
    "overview": "Odysseus, the legendary King of Ithaca, embarks on a long and perilous journey home following the Trojan War. Throughout his voyage, he is forced to confront the whims of gods, mythological monsters, and trials that stretch both his cunning and his humanity to the breaking point.",
    "releaseDate": "2026-07-15",
    "rating": 8,
    "episodes": [
      {
        "id": "1NDxAZwrGzg9zTvP7so4zgQV7BZJp4Y1Q",
        "type": "file",
        "title": "The.Odyssey.2026.iMAX.2160p.UHD.BluRay.REMUX.HDR.HEVC.DTS-HD.MA.5.1-4KHDHub.com.mkv",
        "url": "https://drive.google.com/file/d/1NDxAZwrGzg9zTvP7so4zgQV7BZJp4Y1Q/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1A3WtQvuQC_Y97-GcekhAoTjPbcdUQm0C",
        "type": "file",
        "title": "The.Odyssey.2026.iMAX.1080p.BluRay.REMUX.AVC.DTS-HD.MA.5.1-4KHDHub.com.mkv",
        "url": "https://drive.google.com/file/d/1A3WtQvuQC_Y97-GcekhAoTjPbcdUQm0C/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1OeReta4FpalJjSSqCjkokeZ3JjxEWDtm",
        "type": "file",
        "title": "The.Odyssey.2026.1080p.iMAX.BluRay.HIN-TAM-TEL-Line-English.5.1.ESubs.x264-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1OeReta4FpalJjSSqCjkokeZ3JjxEWDtm/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-possible-love",
    "type": "folder",
    "title": "Possible Love",
    "displayTitle": "Possible Love",
    "color": "bg-[#bde0fe]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/dLz9yHeLw4x4sD0WTSNi7HuK2ke.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/k0BY5D4Ya6NHhsvNYMmaabpvUtS.jpg",
    "overview": "Documentary filmmaker Ye-ji and her wealthy husband Sang-woo cross paths with Ho-seok, a laid-off, traumatized striker, and his wife, Mi-ok. As filming pulls them together, socioeconomic imbalances and unspoken tensions put both marriages to the test.",
    "releaseDate": "2026-09-23",
    "rating": 7.4,
    "episodes": [
      {
        "id": "1rnPYegZ8xI9495td_VMSOcRcfRMvpT9q",
        "type": "file",
        "title": "Possible.Love.2026.1080p.NF.WEB-DL.Multi.DDP5.1.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1rnPYegZ8xI9495td_VMSOcRcfRMvpT9q/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-troy",
    "type": "folder",
    "title": "Troy",
    "displayTitle": "Troy",
    "color": "bg-[#ffafcc]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/a07wLy4ONfpsjnBqMwhlWTJTcm.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/ZPcC5hJh21QiW0jmhMQhZeSoGu.jpg",
    "overview": "In year 1250 B.C. during the late Bronze age, two emerging nations begin to clash. Paris, the Trojan prince, convinces Helen, Queen of Sparta, to leave her husband Menelaus, and sail with him back to Troy. After Menelaus finds out that his wife was taken by the Trojans, he asks his brother Agamemnon to help him get her back. Agamemnon sees this as an opportunity for power. They set off with 1,000 ships holding 50,000 Greeks to Troy.",
    "releaseDate": "2004-05-13",
    "rating": 7.2,
    "episodes": [
      {
        "id": "1BwqN-X_Af-z3ax6baJLS7ZgJNwuINHG6",
        "type": "file",
        "title": "Troy (2004) [Directors Cut] 1080p 10bit BluRay HEVC x265 [Hindi VCD DDP 2.0 224Kbps + English DD 5.1] ESub-(z97-4kHdHub).mkv",
        "url": "https://drive.google.com/file/d/1BwqN-X_Af-z3ax6baJLS7ZgJNwuINHG6/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-the-furious",
    "type": "folder",
    "title": "The Furious",
    "displayTitle": "The Furious",
    "color": "bg-[#ffc8dd]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/ivQ1Z3lI1xWvAeGDHBw3CCYZDGJ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1AVF2fAevpfi2HP6AEpptG1kg8R.jpg",
    "overview": "When Wang Wei's daughter is abducted by a criminal organization and law enforcement declines to intervene due to corruption, Wei embarks on a solo mission to find her. His sole ally is Navin, a determined journalist whose wife has also mysteriously disappeared. Together, this improbable pair confronts the kidnappers in a fierce martial arts confrontation, driven by an intense desire for retribution.",
    "releaseDate": "2026-06-10",
    "rating": 8.1,
    "episodes": [
      {
        "id": "1uFamWLXIhH6H7LOTFmjHQ0Bhks1KErwL",
        "type": "file",
        "title": "The.Furious.2026.1080p.AMZN.WEB-DL.DDP5.1.Atmos.H.265-4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1uFamWLXIhH6H7LOTFmjHQ0Bhks1KErwL/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-satluj",
    "type": "folder",
    "title": "Satluj",
    "displayTitle": "Satluj",
    "color": "bg-[#ff70a6]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/4hBI1IHMVgisZkiBPjIH9MgyNzK.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/lPUgBm8wwxvRA8hRmfQiHfnACTW.jpg",
    "overview": "Triggered by the search for his missing aunt, human rights activist Jaswant Singh Khalra takes on a broken system in a courageous fight to uncover the conspiracy behind thousands of disappearances and extrajudicial killings during the nadir of Punjab’s period of insurgency.",
    "releaseDate": "2026-07-03",
    "rating": 8,
    "episodes": [
      {
        "id": "1v_IJT-ukQG2Chq8aTJqxVpNIy6tf8530",
        "type": "file",
        "title": "Satluj.2026.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1v_IJT-ukQG2Chq8aTJqxVpNIy6tf8530/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-blast",
    "type": "folder",
    "title": "Blast",
    "displayTitle": "Blast",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/mZZBUaAXSeEeO3RovqJssBQyxfK.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/xsoKAonKy1zk5XoQoUG1dUXDCKH.jpg",
    "overview": "A seemingly ordinary family must unleash their hidden martial arts skills when they clash with a ruthless criminal gang tied to corruption and violence.",
    "releaseDate": "2026-05-28",
    "rating": 7.8,
    "episodes": [
      {
        "id": "1anaLgqBgYmkDw2ss0FU0EgNVxY6Zy2lI",
        "type": "file",
        "title": "Blast.2026.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1anaLgqBgYmkDw2ss0FU0EgNVxY6Zy2lI/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-mollywood-times",
    "type": "folder",
    "title": "Mollywood Times",
    "displayTitle": "Mollywood Times",
    "color": "bg-[#cdb4db]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/zUBCBtMsQ8dxnhJhhng4C8U80IU.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/wQwbainQ5CtPWbnwXX144rMIS4E.jpg",
    "overview": "Vineeth Madhavan tries hard to become Malayalam cinema's greatest horror filmmaker, but will the toxic industry affect his dream?",
    "releaseDate": "2026-06-05",
    "rating": 6.6,
    "episodes": [
      {
        "id": "18OtGXIM5xbFzf-uCmQTcdCp3t5E4oArT",
        "type": "file",
        "title": "Mollywood.Times.2026.1080p.DS4K.WEB-DL.Hindi.5.1-Malayam.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/18OtGXIM5xbFzf-uCmQTcdCp3t5E4oArT/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-obsession",
    "type": "folder",
    "title": "Obsession",
    "displayTitle": "Obsession",
    "color": "bg-[#bde0fe]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/bRwnj8WEKBCvmfeUNOukJPwB43K.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/5lTZyuBTNOfawsfPT8Q0cIg6qAF.jpg",
    "overview": "After breaking the mysterious \"One Wish Willow\" to win his crush's heart, a hopeless romantic finds himself getting exactly what he asked for but soon discovers that some desires come at a dark, sinister price.",
    "releaseDate": "2026-05-13",
    "rating": 8.1,
    "episodes": [
      {
        "id": "1ksZC4BjmgWjrJFKHDyh_kOU9MmydJPjk",
        "type": "file",
        "title": "Obsession.2026.1080p.AMZN.WEB-DL.DDP5.1.H.264-KyoGo-4kHdHub.mkv",
        "url": "https://drive.google.com/file/d/1ksZC4BjmgWjrJFKHDyh_kOU9MmydJPjk/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-hoppers",
    "type": "folder",
    "title": "Hoppers",
    "displayTitle": "Hoppers",
    "color": "bg-[#90f1ef]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/pBDLAQTS2dvQ2lWMLX1NXXnWU0t.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/u53UYu5XG2hNgWGvs3xGhAVzypl.jpg",
    "overview": "Scientists have discovered how to 'hop' human consciousness into lifelike robotic animals, allowing people to communicate with animals as animals. Animal lover Mabel seizes an opportunity to use the technology, uncovering mysteries within the animal world beyond anything she could have imagined.",
    "releaseDate": "2026-03-04",
    "rating": 8.1,
    "episodes": [
      {
        "id": "1n4Qii4q-lzASyFCzsnyO3BJrBwKuP00G",
        "type": "file",
        "title": "Hoppers (2026) 1080p BluRay 10bit HEVC [Hindi DDPA 5.1 + English DDP 7.1] x265 (Silence-4kHDHub).mkv",
        "url": "https://drive.google.com/file/d/1n4Qii4q-lzASyFCzsnyO3BJrBwKuP00G/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-iron-lung",
    "type": "folder",
    "title": "Iron Lung",
    "displayTitle": "Iron Lung",
    "color": "bg-[#ff70a6]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/sIwakdbMGS1krtgendTWpxTY9Hw.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/seuG9UslSFybML8C4enbrE6Hsyz.jpg",
    "overview": "In a post-apocalyptic future where an event known as \"The Quiet Rapture\" caused all known stars and habitable planets in the universe to disappear, a convict is sent to search an ocean of blood discovered on a desolate moon, using a small submarine nicknamed the \"Iron Lung\".",
    "releaseDate": "2026-01-30",
    "rating": 6.7,
    "episodes": [
      {
        "id": "150ysdPFhrVMPR48IxDszR6sOVXo55k_6",
        "type": "file",
        "title": "Iron.Lung.2026.1080p.PLAY.WEB-DL.DDP5.1.H.264-4kHDHub.com.mkv",
        "url": "https://drive.google.com/file/d/150ysdPFhrVMPR48IxDszR6sOVXo55k_6/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-star-wars-the-clone-wars",
    "type": "folder",
    "title": "Star Wars The Clone Wars",
    "displayTitle": "Star Wars: The Clone Wars",
    "color": "bg-[#cdb4db]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/iJQfixW818LUdSXlCDL3JZm0S0g.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eVA4ztLIuPEsokkgQ3NRt9rTRVh.jpg",
    "overview": "As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan learner Ahsoka Tano plunge into a dangerous mission to rescue the kidnapped son of crime lord Jabba the Hutt.",
    "releaseDate": "2008-08-05",
    "rating": 6.2,
    "episodes": [
      {
        "id": "1DQy8bbVGVcH98zHt3eCmzxRuU4GjP4rM",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1DQy8bbVGVcH98zHt3eCmzxRuU4GjP4rM",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1EJKL_ENRux93FNk_Xvc94-AtwxEYIJgU",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E01.Ambush.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1EJKL_ENRux93FNk_Xvc94-AtwxEYIJgU/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1yEhTAQis43fldGguwT8_nbneIYIhmTfq",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E02.Rising.Malevolence.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1yEhTAQis43fldGguwT8_nbneIYIhmTfq/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1-Lg5CMlFvGL65VA1pVVxUx7-E8CRCQQD",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E03.Shadow.of.Malevolence.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1-Lg5CMlFvGL65VA1pVVxUx7-E8CRCQQD/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "12z3TaCU9_aZ6o2u75uGJG25dPaA-d3X6",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E04.Destroy.Malevolence.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/12z3TaCU9_aZ6o2u75uGJG25dPaA-d3X6/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1hHjwlaRHVGaEupKRJg0RqRGngBycLj2D",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E05.Rookies.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1hHjwlaRHVGaEupKRJg0RqRGngBycLj2D/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1U0XcM8bkjZm0HJlH1Hf2N7aIKzB3fIDn",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E06.Downfall.of.a.Droid.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1U0XcM8bkjZm0HJlH1Hf2N7aIKzB3fIDn/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1bjwh5lAYZ15rjJ99ZWFCe-kKUW46XIko",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E07.Duel.of.the.Droids.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1bjwh5lAYZ15rjJ99ZWFCe-kKUW46XIko/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1GCa0fz_iO8fWWz5g2IDwuJDsCwmTlFeK",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E08.Bombad.Jedi.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1GCa0fz_iO8fWWz5g2IDwuJDsCwmTlFeK/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1F2iDsL3KYg1JZV2etLrxaecr1e4tQQpg",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E09.Cloak.of.Darkness.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1F2iDsL3KYg1JZV2etLrxaecr1e4tQQpg/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1vHcYOj2mR2J9E_FJSsLFNkJMJNrw_88L",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E10.Lair.of.Grievous.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1vHcYOj2mR2J9E_FJSsLFNkJMJNrw_88L/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1tWqYIWLLCCHc1qRdB7Mps-ejExOZOZh_",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E11.Dooku.Captured.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1tWqYIWLLCCHc1qRdB7Mps-ejExOZOZh_/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1kVZS-xUaEKPMvy1lcYzksqU918o-XNN5",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E12.The.Gungan.General.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1kVZS-xUaEKPMvy1lcYzksqU918o-XNN5/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "17c01fDza5HCyZQGsmXSrr-ynXUyvvsEZ",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E13.Jedi.Crash.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/17c01fDza5HCyZQGsmXSrr-ynXUyvvsEZ/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1B5L6Azjmj342bDw7EG5hdtPcuGIeV_Fc",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E14.Defenders.of.Peace.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1B5L6Azjmj342bDw7EG5hdtPcuGIeV_Fc/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "18Cyn2VvxFIZIYowpVPrCjQzFpcHaNoow",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E15.Trespass.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/18Cyn2VvxFIZIYowpVPrCjQzFpcHaNoow/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1UPtF6FBfD34hFZqpQt1oXeTogDgOF82G",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E16.The.Hidden.Enemy.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1UPtF6FBfD34hFZqpQt1oXeTogDgOF82G/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1hhQQDitDmNN13E_R9iVMVWaWmaDy3CWH",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E17.Blue.Shadow.Virus.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1hhQQDitDmNN13E_R9iVMVWaWmaDy3CWH/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1qJ2dv1zp2OogFchDANK3N1KmP6_2FmJz",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E18.Mystery.of.the.Thousand.Moons.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1qJ2dv1zp2OogFchDANK3N1KmP6_2FmJz/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1Q3YiBix_bzQhCyL72ggINozri4eVk5ul",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E19.Storm.Over.Ryloth.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1Q3YiBix_bzQhCyL72ggINozri4eVk5ul/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1XW9VZuuRtAdjeRX4HzFVmIeInU-SOtLg",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E20.Innocents.of.Ryloth.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1XW9VZuuRtAdjeRX4HzFVmIeInU-SOtLg/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1S4dEzL9DdfUWDekuTHa_Oi6pxcNu0IiD",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E21.Liberty.on.Ryloth.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1S4dEzL9DdfUWDekuTHa_Oi6pxcNu0IiD/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1iDfcg5HeMyBou3ISalmfePqWw8ah5swv",
        "type": "file",
        "title": "Star.Wars.The.Clone.Wars.2008.S01E22.Hostage.Crisis.720p.DSNP.WEB-DL.DDP5.1.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1iDfcg5HeMyBou3ISalmfePqWw8ah5swv/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-dhurandhar-the-revenge",
    "type": "folder",
    "title": "Dhurandhar-the Revenge",
    "displayTitle": "Dhurandhar: The Revenge",
    "color": "bg-[#a2d2ff]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/ov8vrRLZGoXHpYjSY9Vpv1tHJX7.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gRoZG3Z0zJxgElmTsVHOl2dNYXe.jpg",
    "overview": "As rivals close in, the mission spirals into a personal war, spurring a bloodbath in Lyari. Navigating maddening power, a long-kept cover is now at stake!",
    "releaseDate": "2026-03-18",
    "rating": 7.3,
    "episodes": [
      {
        "id": "1N-HZaLYZCZQJrefz8fP4CeVAIoijgC3N",
        "type": "file",
        "title": "Dhurandhar-The.Revenge.2026.1080p.10Bit.HEVC.Hindi.DS4K.WEB-DL.5.1.ESub.x265-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1N-HZaLYZCZQJrefz8fP4CeVAIoijgC3N/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1OLmhsa1kCeSerlGsJAnuSgBYRGGazG5U",
        "type": "file",
        "title": "Dhurandhar.2025.DS4K.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1OLmhsa1kCeSerlGsJAnuSgBYRGGazG5U",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1znoW4l3cRSXDd5wRLuu1rWQwADSAu9ml",
        "type": "file",
        "title": "Dhurandhar.2025.DS4K.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1znoW4l3cRSXDd5wRLuu1rWQwADSAu9ml/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-a-marvel-television-special-presentation----the-punisher-one-last-kill",
    "type": "folder",
    "title": "A Marvel Television Special Presentation -- The Punisher One Last Kill",
    "displayTitle": "The Punisher: One Last Kill",
    "color": "bg-[#ffafcc]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/qQclTgLMDvGBuUBFGHRipxkEwWR.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/qO55CD8tgVL1T4WKn6zYFFiD6lL.jpg",
    "overview": "As Frank Castle searches for meaning beyond revenge, an unexpected force pulls him back into the fight.",
    "releaseDate": "2026-05-12",
    "rating": 8.2,
    "episodes": [
      {
        "id": "1V5ztPgKyCGjeOVC9tOM3pAOicBdCLlyR",
        "type": "file",
        "title": "A.Marvel.Television.Special.Presentation.--.The.Punisher.One.Last.Kill.2026.2160p.DSNP.WEB-DL.DDP5.1.Atmos.DV.HDR10P.H.265-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1V5ztPgKyCGjeOVC9tOM3pAOicBdCLlyR/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-project-hail-mary",
    "type": "folder",
    "title": "Project Hail Mary",
    "displayTitle": "Project Hail Mary",
    "color": "bg-[#ffc8dd]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/kWZ7RkvFqxjgmSzveIF4NwOG9qW.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/umtXaHDmICqfgoQGghx11Y3sSCW.jpg",
    "overview": "Science teacher Ryland Grace wakes up on a spaceship light years from home with no recollection of who he is or how he got there. As his memory returns, he begins to uncover his mission: solve the riddle of the mysterious substance causing the sun to die out. He must call on his scientific knowledge and unorthodox ideas to save everything on Earth from extinction.",
    "releaseDate": "2026-03-15",
    "rating": 8.6,
    "episodes": [
      {
        "id": "10kdcp1tezwgURhFSxpeElvaqGm5d2Rho",
        "type": "file",
        "title": "Project Hail Mary (2026) 2160p iT WEB-DL DV HDR 10bit HEVC [Hindi-Tamil-Telugu YTM DDP 5.1 + English DDPA 5.1] x265 (BYNDR-4kHDHub).mkv",
        "url": "https://drive.google.com/file/d/10kdcp1tezwgURhFSxpeElvaqGm5d2Rho/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1Zo63eYHGLPxz7AYLvw30YuHtG8dmxhKp",
        "type": "file",
        "title": "Project.Hail.Mary.2026.iMAX.1080p.10Bit.HEVC.DS4K.WEB-DL.Hindi.5.1-English.5.1.ESub.x265-HDHub4u.Ag.mkv",
        "url": "https://drive.google.com/file/d/1Zo63eYHGLPxz7AYLvw30YuHtG8dmxhKp/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1tIrCNE6Iv7YGpTY94_C1euuPMq4ZI6D-",
        "type": "file",
        "title": "SAMPLE-Project-Hail.Mary.2026.1080p.V2-iMAX.HDTC.Hindi-Line-English.ORG.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1tIrCNE6Iv7YGpTY94_C1euuPMq4ZI6D-/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-love-insurance-kompany",
    "type": "folder",
    "title": "Love Insurance Kompany",
    "displayTitle": "Love Insurance Kompany",
    "color": "bg-[#90f1ef]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/pOWlTPQtU7sBHaNyQtQS4pwLGuf.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/woos7rldBAKG99HmcbNZNpMjwNk.jpg",
    "overview": "In 2040, an app premised on ensuring romance for all is used widely by the population. When the voice behind the app's AI realizes its misconception to true love, he embarks on a quest to prove that love does not come from a screen.",
    "releaseDate": "2026-04-10",
    "rating": 4.3,
    "episodes": [
      {
        "id": "1wM52nAg3HZCLrgJHAPp9ox4DJnc-W6v7",
        "type": "file",
        "title": "Love.Insurance.Kompany.2026.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1wM52nAg3HZCLrgJHAPp9ox4DJnc-W6v7/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-they-will-kill-you",
    "type": "folder",
    "title": "They Will Kill You",
    "displayTitle": "They Will Kill You",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/6oI4oQKTWMVUlr8Ivqydp28Ruu6.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/qnTdOizsXBzYu3uIbfhHSfE29TE.jpg",
    "overview": "A woman answers a help wanted ad to be a housekeeper in a mysterious New York City high-rise, unaware that she is entering a community that has seen a number of disappearances over the years and may be under the grip of a Satanic cult.",
    "releaseDate": "2026-03-25",
    "rating": 6.8,
    "episodes": [
      {
        "id": "1tJ6Gi51_g7oYW-Ow67NZx3FEVur09igX",
        "type": "file",
        "title": "They.will.Kill.You.2026.1080p.AMZN.WEB-DL.DDP5.1.Atmos.H.265-4kHDHub.com.mkv",
        "url": "https://drive.google.com/file/d/1tJ6Gi51_g7oYW-Ow67NZx3FEVur09igX/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-nukkad-naatak",
    "type": "folder",
    "title": "Nukkad Naatak",
    "displayTitle": "Nukkad Naatak",
    "color": "bg-[#cdb4db]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/ouT4jOENHVyQ1tvrVK78CP9CBoq.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/mvPs3asYSbVYobQAMw7kDaQQsxO.jpg",
    "overview": "After being caught robbing the college canteen, best friends Molshri and Shivang are expelled. To be reinstated, they must enroll five children from an impoverished slum into a local school.",
    "releaseDate": "2026-02-27",
    "rating": 10,
    "episodes": [
      {
        "id": "1UrrctYBzRnc94iw7Rj-JNcvIY2v07aX0",
        "type": "file",
        "title": "Nukkad.Naatak.2026.1080p.NF.WEB-DL.Hindi.DDP5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1UrrctYBzRnc94iw7Rj-JNcvIY2v07aX0/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-tayuan",
    "type": "folder",
    "title": "Tayuan",
    "displayTitle": "Tayuan",
    "color": "bg-[#a2d2ff]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/ovg8gQ0tWA27oO1VRFdfeAcEbhM.jpg",
    "backdrop": null,
    "overview": "Tayuan is the location of the first museum of the Cultural Revolution in China. However, this important Cultural Revolution museum was established with private funds. The reason for its construction here is that there is a tomb of the victims of the Cultural Revolution. This film documents the little-known massacre and the construction of the Cultural Revolution Museum in Shantou, Guangdong during the Cultural Revolution. However, a few years later, this museum was banned by the government.",
    "releaseDate": "2007-07-07",
    "rating": null,
    "episodes": [
      {
        "id": "1xW3PmQVlk-jv5oVi65YwYqNfenV5V7sU",
        "type": "file",
        "title": "TAYUAN.2023.1080p.VMX.WEB-DL.AAC2.0.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1xW3PmQVlk-jv5oVi65YwYqNfenV5V7sU/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-wuthering-heights",
    "type": "folder",
    "title": "Wuthering Heights",
    "displayTitle": "Wuthering Heights",
    "color": "bg-[#ffafcc]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/3YBce6dTh1D5oCMITXk2S5QhPt.jpg",
    "backdrop": null,
    "overview": "",
    "releaseDate": "2026-01-01",
    "rating": null,
    "episodes": [
      {
        "id": "1g4_lK2Qa6Y5NKbTi7q1GA3wV97gyvvtp",
        "type": "file",
        "title": "Wuthering.Heights.2026.1080p.AMZN.WEB-DL.English.DDP5.1.Atmos.H.265-4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/1g4_lK2Qa6Y5NKbTi7q1GA3wV97gyvvtp",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1CxBmFdVepVoZt6jTqXJDTJi1s4_xVXmZ",
        "type": "file",
        "title": "Wuthering.Heights.2026.1080p.AMZN.WEB-DL.English.DDP5.1.Atmos.H.265-4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1CxBmFdVepVoZt6jTqXJDTJi1s4_xVXmZ/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-wonder-man",
    "type": "folder",
    "title": "Wonder Man",
    "displayTitle": "Wonder Man",
    "color": "bg-[#ffc8dd]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/6yy9nQlFt2l6UVWzrfhszFCaZ5C.jpg",
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1dW1wooUkeT5EwwB0F1LpZARErPf2jbVk",
        "type": "file",
        "title": "Wonder.Man.S01.1080p.DSNP.WEB-DL.Hindi.DDP5.1.English.DDP5.1.Atmos.H.264-4kHDHub",
        "url": "https://drive.google.com/drive/folders/1dW1wooUkeT5EwwB0F1LpZARErPf2jbVk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-with-love",
    "type": "folder",
    "title": "With Love",
    "displayTitle": "From Russia with Love",
    "color": "bg-[#90f1ef]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/ifOkjnZ9Ggn8ZkintmXs8tJC8Oe.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/y2gAw8N9OnWr0clWFHLBJHEDxxb.jpg",
    "overview": "Agent 007 is back in the second installment of the James Bond series, this time battling a secret crime organization known as SPECTRE. Russians Rosa Klebb and Kronsteen are out to snatch a decoding device known as the Lektor, using the ravishing Tatiana to lure Bond into helping them. Bond willingly travels to meet Tatiana in Istanbul, where he must rely on his wits to escape with his life in a series of deadly encounters with the enemy.",
    "releaseDate": "1963-10-10",
    "rating": 7.1,
    "episodes": [
      {
        "id": "10ohmQZYRm_xilYEHyCvMqaCQMvwbr3oo",
        "type": "file",
        "title": "With.Love.2026.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/10ohmQZYRm_xilYEHyCvMqaCQMvwbr3oo",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1FQzvomdtlbaX7JXKByA2GqHKAWLv3nds",
        "type": "file",
        "title": "With.Love.2026.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1FQzvomdtlbaX7JXKByA2GqHKAWLv3nds/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "16yTPKHUTQVgUHz0Cl5wLx7Z4BRlnauYi",
        "type": "file",
        "title": "With.Love.2026.1080p.10Bit.HEVC.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/16yTPKHUTQVgUHz0Cl5wLx7Z4BRlnauYi",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1B2iXgPezka65zaAgFO4xEz4FA9NoCU-e",
        "type": "file",
        "title": "With.Love.2026.1080p.10Bit.HEVC.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1B2iXgPezka65zaAgFO4xEz4FA9NoCU-e/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-uncut-gems",
    "type": "folder",
    "title": "Uncut Gems",
    "displayTitle": "Uncut Gems",
    "color": "bg-[#ff70a6]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/6XN1vxHc7kUSqNWtaQKN45J5x2v.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/5qTZGBHJNq6riBliYtOnH4yUN6x.jpg",
    "overview": "A charismatic New York City jeweler always on the lookout for the next big score makes a series of high-stakes bets that could lead to the windfall of a lifetime. Howard must perform a precarious high-wire act, balancing business, family, and encroaching adversaries on all sides in his relentless pursuit of the ultimate win.",
    "releaseDate": "2019-12-13",
    "rating": 7.2,
    "episodes": [
      {
        "id": "17_EB2KVl6NsZ2JmVyt4NOs0O_MBE-u-n",
        "type": "file",
        "title": "Uncut Gems (2019) 1080p 10bit BluRay HEVC [Hindi DDP 5.1 + English AAC 5.1] H.265 (SkumDog-4kHdHub.com)",
        "url": "https://drive.google.com/drive/folders/17_EB2KVl6NsZ2JmVyt4NOs0O_MBE-u-n",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1UnD_o3biX9gVfSswu1VgoRMkNivN5__H",
        "type": "file",
        "title": "Uncut Gems (2019) 1080p 10bit BluRay HEVC [Hindi DDP 5.1 + English AAC 5.1] H.265 (SkumDog-4kHdHub.com).mkv",
        "url": "https://drive.google.com/file/d/1UnD_o3biX9gVfSswu1VgoRMkNivN5__H/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-train-dreams",
    "type": "folder",
    "title": "Train Dreams",
    "displayTitle": "Train Dreams",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/jnaOmD9PmAkNjgVtCn17o7clOYe.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/u5NWHVhZ6HWc1fXnqn82cMar5St.jpg",
    "overview": "A logger leads a life of quiet grace as he experiences love and loss during an era of monumental change in early 20th-century America.",
    "releaseDate": "2025-11-05",
    "rating": 7.3,
    "episodes": [
      {
        "id": "1nPyXsELeuW5rVEyZmrPT1oG2RONOv7EE",
        "type": "file",
        "title": "Train Dreams (2025) 2160p NF 10bit WEB-DL SDR HEVC [Hindi DDP 5.1 + English DDPA 5.1] H.265 (CHDWEB-Ionicboy)",
        "url": "https://drive.google.com/drive/folders/1nPyXsELeuW5rVEyZmrPT1oG2RONOv7EE",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1oB724nDH4sp0Tw64KtWxslxQmNItzEjz",
        "type": "file",
        "title": "Train Dreams (2025) 2160p NF 10bit WEB-DL SDR HEVC [Hindi DDP 5.1 + English DDPA 5.1] H.265 (CHDWEB-Ionicboy).mkv",
        "url": "https://drive.google.com/file/d/1oB724nDH4sp0Tw64KtWxslxQmNItzEjz/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-the-secret-agent",
    "type": "folder",
    "title": "The Secret Agent",
    "displayTitle": "The Secret Agent",
    "color": "bg-[#a2d2ff]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/iLE2YOmeboeTDC7GlOp1dzh1VFo.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/eeGRpU64sIrRApjWXvTpK5Lep2K.jpg",
    "overview": "Brazil, 1977. Marcelo, a technology expert in his early 40s, is on the run. Hoping to reunite with his son, he travels to Recife during Carnival but soon realizes that the city is not the safe haven he was expecting.",
    "releaseDate": "2025-07-23",
    "rating": 7.1,
    "episodes": [
      {
        "id": "18dJkOmGdGcTxjTL62Mgk7SSR_Kjr_Ja3",
        "type": "file",
        "title": "The.Secret.Agent.2025.1080p.AMZN.WEB-DL.DDP5.1.H.264-4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/18dJkOmGdGcTxjTL62Mgk7SSR_Kjr_Ja3",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1MM53H-JiZECm8jXxQkOq-KqdZFOXpCWK",
        "type": "file",
        "title": "The.Secret.Agent.2025.1080p.AMZN.WEB-DL.DDP5.1.H.264-4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1MM53H-JiZECm8jXxQkOq-KqdZFOXpCWK/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-the-running-man",
    "type": "folder",
    "title": "The Running Man",
    "displayTitle": "The Running Man",
    "color": "bg-[#bde0fe]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/dKL78O9zxczVgjtNcQ9UkbYLzqX.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/8fMOzkMoTB7IR1z50yeOv40NOUU.jpg",
    "overview": "Desperate to save his sick daughter, working-class Ben Richards is convinced by The Running Man's charming but ruthless producer to enter the deadly competition game as a last resort. But Ben's defiance, instincts, and grit turn him into an unexpected fan favorite — and a threat to the entire system. As ratings skyrocket, so does the danger, and Ben must outwit not just the Hunters, but a nation addicted to watching him fall.",
    "releaseDate": "2025-11-11",
    "rating": 6.7,
    "episodes": [
      {
        "id": "1RZaA02qRPJX8JMDwrWhsAwkt8WaZPG8C",
        "type": "file",
        "title": "The.Running.Man.2025.1080p.AMZN.WEB-DL.Hindi.DDP5.1.English.DDP5.1.H.265-4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/1RZaA02qRPJX8JMDwrWhsAwkt8WaZPG8C",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "19iKH_f9o4fCPLYF1FBNLFCrQNqnBbGht",
        "type": "file",
        "title": "The.Running.Man.2025.1080p.AMZN.WEB-DL.Hindi.DDP5.1.English.DDP5.1.H.265-4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/19iKH_f9o4fCPLYF1FBNLFCrQNqnBbGht/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-the-rip",
    "type": "folder",
    "title": "The Rip",
    "displayTitle": "The Rip",
    "color": "bg-[#ffafcc]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/4wsYWH73Hb1B6noGIFaRQSAkuXj.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gFph0uq6i9gLwtvCKTYu41PoxoQ.jpg",
    "overview": "Trust frays when a team of Miami cops discovers millions in cash inside a run-down stash house, calling everyone — and everything — into question.",
    "releaseDate": "2026-01-13",
    "rating": 7,
    "episodes": [
      {
        "id": "1bQS23JbtkTKFHhNOHpm9F_BF4Q0XwQeQ",
        "type": "file",
        "title": "The.Rip.2026.1080p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.264-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1bQS23JbtkTKFHhNOHpm9F_BF4Q0XwQeQ",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1Hiq7nigQAQ4bZiNr9a1fwL07brJ_oyLt",
        "type": "file",
        "title": "The.Rip.2026.1080p.NF.WEB-DL.Multi.DDP5.1.Atmos.H.264-4kHdHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1Hiq7nigQAQ4bZiNr9a1fwL07brJ_oyLt/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-the-bengal-files",
    "type": "folder",
    "title": "The Bengal Files",
    "displayTitle": "The Bengal Files",
    "color": "bg-[#ff70a6]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/3gbZh1S735CLz7NwFRb7bycUWkP.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/ncvfuh7OZG46Ohiw73RQfKVNecO.jpg",
    "overview": "A criminal investigator uncovers a web of corruption during a missing person investigation, while a figure connected to the case reflects on the communal violence which broke out ahead of India's partition.",
    "releaseDate": "2025-09-05",
    "rating": 6.1,
    "episodes": [
      {
        "id": "119qdq-gK_pBwARkwAYjZ0dh2fzwv6bUI",
        "type": "file",
        "title": "The.Bengal.Files.2025.UNCUT.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/119qdq-gK_pBwARkwAYjZ0dh2fzwv6bUI",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "17kSDS1vDKrWYQnoekVIRl78oetjyMsnl",
        "type": "file",
        "title": "The.Bengal.Files.2025.UNCUT.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/17kSDS1vDKrWYQnoekVIRl78oetjyMsnl/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-the-ba---ds-of-bollywood-s01-ddpa5-1-esub--hdhub4u-ms",
    "type": "folder",
    "title": "The Ba---ds Of Bollywood S01 Ddpa5 1 Esub -Hdhub4u Ms",
    "displayTitle": "The Ba---ds Of Bollywood S01 Ddpa5 1 Esub -Hdhub4u Ms",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": null,
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1S4eDp0YVibnT5s58z1fA5zpPouKBWVFo",
        "type": "file",
        "title": "The.Ba---ds.of.Bollywood.S01.1080p.NF.WEB-DL.Hindi.DDPA5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1S4eDp0YVibnT5s58z1fA5zpPouKBWVFo",
        "color": "bg-[#ffde00]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-star-wars-andor-s01-5-1--5-1--hdhub4u-ms",
    "type": "folder",
    "title": "Star Wars Andor S01 5 1- 5 1 -Hdhub4u Ms",
    "displayTitle": "Star Wars Andor S01 5 1- 5 1 -Hdhub4u Ms",
    "color": "bg-[#a2d2ff]",
    "genre": "Movies",
    "poster": null,
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1XMSKxLB4p8NF-d7FUShNHrLvB5zoOF8H",
        "type": "file",
        "title": "Star.Wars.Andor.S01.1080p.10Bit.BluRay.Hindi.5.1-English.5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1XMSKxLB4p8NF-d7FUShNHrLvB5zoOF8H",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-severance-s01-5-1-esub--hdhub4u-tv",
    "type": "folder",
    "title": "Severance S01 5 1 Esub -Hdhub4u Tv",
    "displayTitle": "Severance S01 5 1 Esub -Hdhub4u Tv",
    "color": "bg-[#bde0fe]",
    "genre": "Movies",
    "poster": null,
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1TLJwooS8eWF5wZr6R6aTknl0VDI6a4Xz",
        "type": "file",
        "title": "Severance.S01.1080p.WEB-DL.English.5.1.ESub.x264-HDHub4u.Tv",
        "url": "https://drive.google.com/drive/folders/1TLJwooS8eWF5wZr6R6aTknl0VDI6a4Xz",
        "color": "bg-[#90f1ef]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-sarvam-maya",
    "type": "folder",
    "title": "Sarvam Maya",
    "displayTitle": "Sarvam Maya",
    "color": "bg-[#ffc8dd]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/ntyO3ngllfNxDMkZ2QxHytwFzxT.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7PKHa6bPXTJXcqdMsK4uwV5q96h.jpg",
    "overview": "An atheist priest's life is upended after performing an exorcism, bonding with a charming spirit who helps him pursue music and heal his past.",
    "releaseDate": "2025-12-25",
    "rating": 7.8,
    "episodes": [
      {
        "id": "1IFqEPOkbkq71uHyYOo1TFc5-v1eMyATJ",
        "type": "file",
        "title": "Sarvam.Maya.2025.DS4K.1080p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1IFqEPOkbkq71uHyYOo1TFc5-v1eMyATJ",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1oRSAnWt8_1zRoqJkcDV299ovgUlV8V75",
        "type": "file",
        "title": "Sarvam.Maya.2025.DS4K.1080p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1oRSAnWt8_1zRoqJkcDV299ovgUlV8V75/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-predator---badlands",
    "type": "folder",
    "title": "Predator - Badlands",
    "displayTitle": "Predator: Badlands",
    "color": "bg-[#90f1ef]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/pHpq9yNUIo6aDoCXEBzjSolywgz.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/82lM4GJ9uuNvNDOEpxFy77uv4Ak.jpg",
    "overview": "Cast out from his clan, a young Predator finds an unlikely ally in a damaged android and embarks on a treacherous journey in search of the ultimate adversary.",
    "releaseDate": "2025-11-05",
    "rating": 7.8,
    "episodes": [
      {
        "id": "106Eo3LQIqlFOpbR5ix2snGxnITDpGtHT",
        "type": "file",
        "title": "Predator - Badlands (2025) 1080p BluRay 10bit HEVC [Hindi-Tamil-Telugu DDP 5.1 + English DDP 7.1] x265 (WiKi-4kHDHub)",
        "url": "https://drive.google.com/drive/folders/106Eo3LQIqlFOpbR5ix2snGxnITDpGtHT",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1taKUaUH0Gx2_kucQPtDuoUWSL1UK43SG",
        "type": "file",
        "title": "Predator - Badlands (2025) 1080p BluRay 10bit HEVC [Hindi-Tamil-Telugu DDP 5.1 + English DDP 7.1] x265 (WiKi-4kHDHub).mkv",
        "url": "https://drive.google.com/file/d/1taKUaUH0Gx2_kucQPtDuoUWSL1UK43SG/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-one-battle-after-another",
    "type": "folder",
    "title": "One Battle After Another",
    "displayTitle": "One Battle After Another",
    "color": "bg-[#a2d2ff]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/lbBWwxBht4JFP5PsuJ5onpMqugW.jpg",
    "backdrop": null,
    "overview": "",
    "releaseDate": "2025-01-01",
    "rating": null,
    "episodes": [
      {
        "id": "12ZP_t8pd4tB2n2npsDrEstCkdcPXT7iE",
        "type": "file",
        "title": "One.Battle.After.Another.2025.1080p.AMZN.WEB-DL.English.DDP5.1.H.264-4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/12ZP_t8pd4tB2n2npsDrEstCkdcPXT7iE",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1HLmjB6p4jJ0him8U5ijcyE1uzn9zUaPB",
        "type": "file",
        "title": "One.Battle.After.Another.2025.1080p.AMZN.WEB-DL.English.DDP5.1.H.264-4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1HLmjB6p4jJ0him8U5ijcyE1uzn9zUaPB/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-no-other-choice",
    "type": "folder",
    "title": "No Other Choice",
    "displayTitle": "No Other Choice",
    "color": "bg-[#bde0fe]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/sBpxTGLzKnvPSVtL5yQYpSxvKEb.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1ktHy4yBupG3JzYoFsQ8DFoqZh4.jpg",
    "overview": "After being laid off and humiliated by a ruthless job market, a veteran paper mill manager descends into violence in a desperate bid to reclaim his dignity.",
    "releaseDate": "2025-09-24",
    "rating": 7.5,
    "episodes": [
      {
        "id": "1zIhH_nziWiBLB5FKRi8tgnYPk3TDuNc6",
        "type": "file",
        "title": "No Other Choice 2025 1080p WEB-DL Korean AAC2.0 x264 - 4kHDHub.com",
        "url": "https://drive.google.com/drive/folders/1zIhH_nziWiBLB5FKRi8tgnYPk3TDuNc6",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1hmAkmalBIyxNBzayalZFv7wzPd2WTVmH",
        "type": "file",
        "title": "No Other Choice 2025 1080p WEB-DL Korean AAC2.0 x264 - 4kHDHub.com (1).mkv",
        "url": "https://drive.google.com/file/d/1hmAkmalBIyxNBzayalZFv7wzPd2WTVmH/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "110F12W-zQtqhivTqeKt4Uj34MxsHoTii",
        "type": "file",
        "title": "No Other Choice 2025 1080p WEB-DL Korean AAC2.0 x264 - 4kHDHub.com.mkv",
        "url": "https://drive.google.com/file/d/110F12W-zQtqhivTqeKt4Uj34MxsHoTii/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1LVfqtKKdYAZJeb89-I-iv4s4TqQ5tEZj",
        "type": "file",
        "title": "No Other Choice 2025 1080p WEB-DL Korean AAC2.0 x264 - 4kHDHub.com (1)",
        "url": "https://drive.google.com/drive/folders/1LVfqtKKdYAZJeb89-I-iv4s4TqQ5tEZj",
        "color": "bg-[#90f1ef]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-maranamass",
    "type": "folder",
    "title": "Maranamass",
    "displayTitle": "Maranamass",
    "color": "bg-[#ffc8dd]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/erU6DGyYGEFrnE4reiGX3pytU2e.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/hzUZ7MQjLhI3ucx33gPSgV9mMW1.jpg",
    "overview": "An unlikely group of people become trapped on a bus with a man they do not realise is the serial killer terrorising their community.",
    "releaseDate": "2025-04-10",
    "rating": 5.9,
    "episodes": [
      {
        "id": "1aiBSMpHGcrL2z0JXDgARQO1P2puIiHli",
        "type": "file",
        "title": "Maranamass.2025.1080p.SLiV.WEB-DL.Hindi.DDP5.1-Multi.DDP5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1aiBSMpHGcrL2z0JXDgARQO1P2puIiHli",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1sdelp7wKkybKzajIeiATSZlzxCKi3aO5",
        "type": "file",
        "title": "Maranamass.2025.1080p.SLiV.WEB-DL.Hindi.DDP5.1-Multi.DDP5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1sdelp7wKkybKzajIeiATSZlzxCKi3aO5/view?usp=drivesdk",
        "color": "bg-[#ffafcc]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-manjummel-boys",
    "type": "folder",
    "title": "Manjummel Boys",
    "displayTitle": "Manjummel Boys",
    "color": "bg-[#90f1ef]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/bswrtewwthpsh6nABiqKevU4UBI.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/zGsHpuMN412VyzJZZnQeq4lMdjF.jpg",
    "overview": "A carefree vacation turns into a desperate race against time when a group of lifelong friends must unite to save one of their own from a notoriously perilous, uncharted abyss deep within the Guna Caves.",
    "releaseDate": "2024-02-22",
    "rating": 7.8,
    "episodes": [
      {
        "id": "1iEf_rnpE1UExP9IERcLIeupAqTcgAgOd",
        "type": "file",
        "title": "Manjummel.Boys.2024.1080p.WEB-DL.HIN-MAL.DDP5.1.Atmos.H.264-HDHub4u.Tv",
        "url": "https://drive.google.com/drive/folders/1iEf_rnpE1UExP9IERcLIeupAqTcgAgOd",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "19rkJW6jekU9y4S5sbYaj-BXhSq5ri0Gh",
        "type": "file",
        "title": "Manjummel.Boys.2024.1080p.WEB-DL.HIN-MAL.DDP5.1.Atmos.H.264-HDHub4u.Tv.mkv",
        "url": "https://drive.google.com/file/d/19rkJW6jekU9y4S5sbYaj-BXhSq5ri0Gh/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-mahavatar-narsimha",
    "type": "folder",
    "title": "Mahavatar Narsimha",
    "displayTitle": "Mahavatar Narsimha",
    "color": "bg-[#ff70a6]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/wfGTnnP35bWCd8iOtmKa2Hy7MAQ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/xFjk2l1SGgvrMYlFIHGiP7BfvEY.jpg",
    "overview": "Tyrannical demon Hiranyakashyap challenges Vishnu, proclaiming himself a god. However, his son Prahlad remains devoted to Vishnu, who appears as Narsimha to defeat the demon.",
    "releaseDate": "2025-07-25",
    "rating": 7.3,
    "episodes": [
      {
        "id": "1psVmh5268suINxdJ66hzcYqTdpRGr-lz",
        "type": "file",
        "title": "Mahavatar.Narsimha.2025.1080p.NF.WEB-DL.MULTi.DDP5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1psVmh5268suINxdJ66hzcYqTdpRGr-lz",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1Buu46kkT4XKQbBCOMcVhPDzpIDIWhogc",
        "type": "file",
        "title": "Mahavatar.Narsimha.2025.1080p.NF.WEB-DL.MULTi.DDP5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1Buu46kkT4XKQbBCOMcVhPDzpIDIWhogc/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-madharaasi",
    "type": "folder",
    "title": "Madharaasi",
    "displayTitle": "Madharaasi",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/dw3Dllz1gV7186m7clqNDnI9R28.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/nmPzYjRPAd3iVOgrLXlvh6HuvRN.jpg",
    "overview": "A man with a psychological disorder overcomes trauma and confronts his nemesis in a fast-paced action film with romance and unique elements, exploring themes of resilience and redemption.",
    "releaseDate": "2025-09-04",
    "rating": 6.8,
    "episodes": [
      {
        "id": "1A8FkaulQzTyDmectRU3Ih5Ipoi0yjC2Z",
        "type": "file",
        "title": "Madharaasi.2025.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1A8FkaulQzTyDmectRU3Ih5Ipoi0yjC2Z",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1cofeI3Iry5Bcxrf1IVSX9OD6lNCMUESS",
        "type": "file",
        "title": "Madharaasi.2025.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1cofeI3Iry5Bcxrf1IVSX9OD6lNCMUESS/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-maamla-legal-hai-s02-5-1-esub--hdhub4u-ms",
    "type": "folder",
    "title": "Maamla Legal Hai S02 5 1 Esub -Hdhub4u Ms",
    "displayTitle": "Maamla Legal Hai S02 5 1 Esub -Hdhub4u Ms",
    "color": "bg-[#cdb4db]",
    "genre": "Movies",
    "poster": null,
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1H13gZcVqUyJXI4R9daHe9JvtZUS9PadK",
        "type": "file",
        "title": "Maamla.Legal.Hai.S02.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1H13gZcVqUyJXI4R9daHe9JvtZUS9PadK",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-lokah-chapter-1-chandra",
    "type": "folder",
    "title": "Lokah Chapter 1-chandra",
    "displayTitle": "Lokah Chapter 1: Chandra",
    "color": "bg-[#a2d2ff]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/nRn6is4m5sikO1rSoCoRT2rYtXB.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tkRZ8BpIlvQIFBQWwEHuAlxczyb.jpg",
    "overview": "The story follows Chandra, a mysterious, goth-influenced woman who has just moved to Bangalore and begins working night shifts at a café. Across the road from her apartment live Sunny and Venu, two aimless bachelors. Sunny becomes infatuated with Chandra, observing her odd routines, strange visitors, and reclusive nature. Their dynamic changes when Sunny gets a glimpse of Chandra in her act.",
    "releaseDate": "2025-08-28",
    "rating": 7.3,
    "episodes": [
      {
        "id": "1Q3t88Jqw2kCcKsIJ5gaOZGoO1df7YeCW",
        "type": "file",
        "title": "Lokah.Chapter.1-Chandra.2025.720p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1Q3t88Jqw2kCcKsIJ5gaOZGoO1df7YeCW",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "18ssUG2e9-sZrNqGI2ICKPI1aFvjy86xo",
        "type": "file",
        "title": "Lokah.Chapter.1-Chandra.2025.720p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/18ssUG2e9-sZrNqGI2ICKPI1aFvjy86xo/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1tiXI9qZHyYOuS29KVfAjnb-wn-br7tzo",
        "type": "file",
        "title": "Lokah.Chapter.1-Chandra.2025.4K-2160p.SDR.HS.WEB-DL.Multi.DDP5.1.ESub.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1tiXI9qZHyYOuS29KVfAjnb-wn-br7tzo",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1OtXmYVRxRA1mXFkN2H6U3N7hxkakHYvN",
        "type": "file",
        "title": "Lokah.Chapter.1-Chandra.2025.4K-2160p.SDR.HS.WEB-DL.Multi.DDP5.1.ESub.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1OtXmYVRxRA1mXFkN2H6U3N7hxkakHYvN/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1W1KXAZeayfAmJ1g4JZeM4VdRrMFOGQot",
        "type": "file",
        "title": "Lokah.Chapter.1-Chandra.2025.1080p.10Bit.HEVC.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1W1KXAZeayfAmJ1g4JZeM4VdRrMFOGQot",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1czsbCaqmeyjov2mp8w8sWOCq9aKeeGK9",
        "type": "file",
        "title": "Lokah.Chapter.1-Chandra.2025.1080p.10Bit.HEVC.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1czsbCaqmeyjov2mp8w8sWOCq9aKeeGK9/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-kurukshetra-s01-part-2-5-1-esub--hdhub4u-ms",
    "type": "folder",
    "title": "Kurukshetra S01 Part-2 5 1 Esub -Hdhub4u Ms",
    "displayTitle": "Kurukshetra S01 Part-2 5 1 Esub -Hdhub4u Ms",
    "color": "bg-[#bde0fe]",
    "genre": "Movies",
    "poster": null,
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1FI95SYUd4s86UyjPgTcXr1SJWGzJF2f0",
        "type": "file",
        "title": "Kurukshetra.S01.PART-2.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1FI95SYUd4s86UyjPgTcXr1SJWGzJF2f0",
        "color": "bg-[#a2d2ff]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-kurukshetra-s01-p1-5-1-esub--hdhub4u-ms",
    "type": "folder",
    "title": "Kurukshetra S01-p1 5 1 Esub -Hdhub4u Ms",
    "displayTitle": "Kurukshetra S01-p1 5 1 Esub -Hdhub4u Ms",
    "color": "bg-[#ffafcc]",
    "genre": "Movies",
    "poster": null,
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1LK-zIKCMrNaerAZVdr87ilPDX60lJakp",
        "type": "file",
        "title": "Kurukshetra.S01-P1.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1LK-zIKCMrNaerAZVdr87ilPDX60lJakp",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-kennedy",
    "type": "folder",
    "title": "Kennedy",
    "displayTitle": "Kennedy",
    "color": "bg-[#ffc8dd]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/oi8PrMckw1zOrkfVxwo0o6h7I27.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/AspsIxsgWYlV2hL2WD2FHQo9eVe.jpg",
    "overview": "An insomniac former cop, Kennedy has been presumed dead for years. Yet, in secret, he continues to serve a corrupt system while seeking redemption. Halfway between thriller and film noir, Kennedy chronicles a violent and bloody vendetta in the dark streets of Mumbai. At the rate of the murders, Kennedy's character reveals itself more and more and sinks into a spiral that seems to have no way out.",
    "releaseDate": "2023-05-24",
    "rating": 6.2,
    "episodes": [
      {
        "id": "1OcBJWoaYZOtRwgLStbz4rgSZwBKi6MYb",
        "type": "file",
        "title": "Kennedy.2023.4K-2160p.SDR.LBXD.WEB-DL.Hindi.AAC5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1OcBJWoaYZOtRwgLStbz4rgSZwBKi6MYb",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1HhgpIAjgBVN6s1nHXgWmpSRIcQb9cG-J",
        "type": "file",
        "title": "Kennedy.2023.4K-2160p.SDR.LBXD.WEB-DL.Hindi.AAC5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1HhgpIAjgBVN6s1nHXgWmpSRIcQb9cG-J/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-kalamkaval",
    "type": "folder",
    "title": "Kalamkaval",
    "displayTitle": "Kalamkaval",
    "color": "bg-[#90f1ef]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/5vdogNH72GrriiZ45H8U7CPWGfO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/iF0gpj1HFRCi7VcWnJTg90ApYBW.jpg",
    "overview": "Early 2010s. A routine Kerala Police inquiry in the quiet village of Kottayikonam takes an unexpected turn when a trail of seemingly minor clues unravels into a string of disturbing cases. The investigation soon crosses into Tamil Nadu, revealing unsolved mysteries that have lingered for years.",
    "releaseDate": "2025-12-05",
    "rating": 6.2,
    "episodes": [
      {
        "id": "1_oLPlI26jSXgWS-vrha_gNiXMTCUa1He",
        "type": "file",
        "title": "Kalamkaval.2025.1080p.DS4K.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1_oLPlI26jSXgWS-vrha_gNiXMTCUa1He",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1qtTTZCkGQyHRczgqMJMaTdeCS3_ibt1F",
        "type": "file",
        "title": "Kalamkaval.2025.1080p.DS4K.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1qtTTZCkGQyHRczgqMJMaTdeCS3_ibt1F/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-jolly-llb-3",
    "type": "folder",
    "title": "Jolly Llb-3",
    "displayTitle": "Jolly LLB 3",
    "color": "bg-[#ff70a6]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/bwRoU9p5GvjxgPfmIgsfcJ4ydng.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/gC1kJpDPtaogbq7N543si20jC0w.jpg",
    "overview": "The third part of the Jolly LLB trilogy brings back Jagdish Tyagi and Jagdishwar Mishra for the biggest face-off as penurious widow Janki Devi Solanki awaits justice against business tycoon Haribhai Khaitan in a satire on the judiciary, justice and the gulf between the privileged and the people on the other side of the spectrum.",
    "releaseDate": "2025-09-19",
    "rating": 6.5,
    "episodes": [
      {
        "id": "17Q7VysJjT9vHiAzxiAltqFqk7ySDqJaV",
        "type": "file",
        "title": "Jolly.LLB-3.2025.DS4K.1080p.WEB-DL.DDP5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/17Q7VysJjT9vHiAzxiAltqFqk7ySDqJaV",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1GxWE6KWoS1X321ifLx911_1gIJGxLm3q",
        "type": "file",
        "title": "Jolly.LLB-3.2025.DS4K.1080p.WEB-DL.DDP5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1GxWE6KWoS1X321ifLx911_1gIJGxLm3q/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-jana-nayagan",
    "type": "folder",
    "title": "Jana Nayagan",
    "displayTitle": "Jana Nayagan",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/jt8pfSIdi47YpFMMWVRr8w5u2S0.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/v3lNH2gCojWYXVuXcT9FZLBxcSq.jpg",
    "overview": "A clash of ideologies. One stands for the people, the other feeds on control. Their paths collided once before. Years later, a child’s silent fear ignites the past, drawing a former police officer into a battle far bigger than personal revenge.",
    "releaseDate": "2026-07-22",
    "rating": 4.7,
    "episodes": [
      {
        "id": "1zyKdPixVwd0jDegdE-aZGzGdaav2DofZ",
        "type": "file",
        "title": "Jana.Nayagan.2026.TAMiL.480p.WEB-LEAK.2.0.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1zyKdPixVwd0jDegdE-aZGzGdaav2DofZ",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1HLoQQUboKNy0Z043Dvm8hoqyQXMsWIsP",
        "type": "file",
        "title": "Jana.Nayagan.2026.TAMiL.480p.WEB-LEAK.2.0.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1HLoQQUboKNy0Z043Dvm8hoqyQXMsWIsP/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1wmaMVSwCyUER0okPlFfRI4iB7LcePW3C",
        "type": "file",
        "title": "Jana.Nayagan.2026.TAMiL.1080p.HQ.WEB-LEAK.DD2.0.x264-HDHub4u.Ms-13GB",
        "url": "https://drive.google.com/drive/folders/1wmaMVSwCyUER0okPlFfRI4iB7LcePW3C",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1YF2yxJntK11T7-1K9uyARS97WfHyQDha",
        "type": "file",
        "title": "Jana.Nayagan.2026.TAMiL.1080p.HQ.WEB-LEAK.DD2.0.x264-HDHub4u.Ms-13GB.mkv",
        "url": "https://drive.google.com/file/d/1YF2yxJntK11T7-1K9uyARS97WfHyQDha/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-ikkis",
    "type": "folder",
    "title": "Ikkis",
    "displayTitle": "Ikkis",
    "color": "bg-[#a2d2ff]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/dtdZ6QhcPyxGhpwamo8W8Yeiguh.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/wbhoYwvqgadchfMgUOfOp87QZDS.jpg",
    "overview": "Second Lieutenant and India's youngest Param Vir Chakra recipient, Arun Khetarpal, gave his life fighting for his battalion and the country during the 1971 Battle of Basantar. Ikkis also takes a reflective look at the futility of war through the eyes of Khetarpal's father, who visits his ancestral home in Sargodha and Alma Mater for reunion, which now happens to be in post-partition Pakistan, 30 years later.",
    "releaseDate": "2026-01-01",
    "rating": 6.6,
    "episodes": [
      {
        "id": "1YRDhMnWa0MeJ6eGawiJFGKHuM9NXipeL",
        "type": "file",
        "title": "Ikkis.2026.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1YRDhMnWa0MeJ6eGawiJFGKHuM9NXipeL",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1naFZI1EUmfE-rPp8eFCRzwNUMv6A_n7d",
        "type": "file",
        "title": "Ikkis.2026.1080p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1naFZI1EUmfE-rPp8eFCRzwNUMv6A_n7d/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-idli-kadai",
    "type": "folder",
    "title": "Idli Kadai",
    "displayTitle": "Idli Kadai",
    "color": "bg-[#bde0fe]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/9ViF6UTWMh14gx77RvFALe5R6AL.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/mXRzeWQXDdfPuT9KckNjSdiWo6Z.jpg",
    "overview": "A simple man's search for success leads him to rediscover his roots.",
    "releaseDate": "2025-10-01",
    "rating": 6.4,
    "episodes": [
      {
        "id": "1I8KZntRrMlnQS_bQFomenk7cLvZXGCPg",
        "type": "file",
        "title": "Idli.Kadai.2025.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1I8KZntRrMlnQS_bQFomenk7cLvZXGCPg",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1d7ugi-Xp3KXnVWvdS5mBmHEo9ngmKkwx",
        "type": "file",
        "title": "Idli.Kadai.2025.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1d7ugi-Xp3KXnVWvdS5mBmHEo9ngmKkwx/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-hridayapoorvam",
    "type": "folder",
    "title": "Hridayapoorvam",
    "displayTitle": "Hridayapoorvam",
    "color": "bg-[#ffafcc]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/j6M2odS1RqGEUPKirIvB1VZ9i6Y.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7HATFCB88pCbTyFytbUM48aZtpy.jpg",
    "overview": "Sandeep, a middle-aged bachelor who recently got a heart transplant, travels to Pune to attend the engagement of his heart-donor’s daughter, Haritha. Her engagement gets broken and Sandeep injures his back on the same day, forcing him to stay back in Pune for a few weeks, in his heart-donor’s house – who was an adventurous Colonel.",
    "releaseDate": "2025-08-28",
    "rating": 6.6,
    "episodes": [
      {
        "id": "1SqKfjN10VVjxsGPgWwFcG3s5H9CLwJQd",
        "type": "file",
        "title": "Hridayapoorvam.2025.4K-2160p.SDR.WEB-DL.MULTI.DDP5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1SqKfjN10VVjxsGPgWwFcG3s5H9CLwJQd",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1ceEGAnSC2gT-8tnO-AG6gJYbjVk98tbi",
        "type": "file",
        "title": "Hridayapoorvam.2025.4K-2160p.SDR.WEB-DL.MULTI.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1ceEGAnSC2gT-8tnO-AG6gJYbjVk98tbi/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-homebound",
    "type": "folder",
    "title": "Homebound",
    "displayTitle": "Homebound",
    "color": "bg-[#ffc8dd]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/vyezjSvSdLO0bvr6jSNuFi6yuiw.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1DBF16ooV12ZjBgy0pNPwyxOOid.jpg",
    "overview": "Two childhood friends from a small North Indian village chase a police job that promises them the dignity they’ve long been denied. But as they inch closer to their dream, mounting desperation threatens the bond that holds them together.",
    "releaseDate": "2025-09-26",
    "rating": 7.7,
    "episodes": [
      {
        "id": "1X88g9Ga4yag-IVKEAE9QwTWRIayhUQCI",
        "type": "file",
        "title": "Homebound.2025.720p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1X88g9Ga4yag-IVKEAE9QwTWRIayhUQCI",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1MTyqcOFg2wkya_A-dBV_e58SkDHXjgh5",
        "type": "file",
        "title": "Homebound.2025.720p.Hindi.WEB-DL.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1MTyqcOFg2wkya_A-dBV_e58SkDHXjgh5/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "1LPJRqK8NPqvzPBHP3Pr9Y4B8FdkZZ4Pr",
        "type": "file",
        "title": "Homebound.2025.4K-2160p.SDR.10Bit.NF.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1LPJRqK8NPqvzPBHP3Pr9Y4B8FdkZZ4Pr",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1c_FCRFgMtZOGRMsYK66NLaTRhjru_28_",
        "type": "file",
        "title": "Homebound.2025.4K-2160p.SDR.10Bit.NF.WEB-DL.Hindi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1c_FCRFgMtZOGRMsYK66NLaTRhjru_28_/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-hamnet",
    "type": "folder",
    "title": "Hamnet",
    "displayTitle": "Hamnet",
    "color": "bg-[#90f1ef]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/vbeyOZm2bvBXcbgPD3v6o94epPX.jpg",
    "backdrop": null,
    "overview": "",
    "releaseDate": "2025-01-01",
    "rating": null,
    "episodes": [
      {
        "id": "1c5Ghnrfo3yfMFdDqfRVDsNzgWa3KaDMw",
        "type": "file",
        "title": "Hamnet.2025.1080p.iT.WEB-DL.English.DDP5.1.Atmos.H.265-4kHDHub.Com",
        "url": "https://drive.google.com/drive/folders/1c5Ghnrfo3yfMFdDqfRVDsNzgWa3KaDMw",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1VahjeQjLVRQnJONZP8OMs3lw47Ym6rVM",
        "type": "file",
        "title": "Hamnet.2025.1080p.iT.WEB-DL.English.DDP5.1.Atmos.H.265-4kHDHub.Com.mkv",
        "url": "https://drive.google.com/file/d/1VahjeQjLVRQnJONZP8OMs3lw47Ym6rVM/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-good-luck-have-fun-dont-die",
    "type": "folder",
    "title": "Good Luck Have Fun Dont Die",
    "displayTitle": "Good Luck, Have Fun, Don't Die",
    "color": "bg-[#ff70a6]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/rWcfOdY7TU6lTdazWj0ebDZnAfO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/drRxbu2OHG0DEENptZ8wI5f0uEU.jpg",
    "overview": "A 'Man from the Future' arrives at an LA diner where he must recruit the precise combination of disgruntled patrons to join him on a one-night quest to save the world from the terminal threat of a rogue artificial intelligence.",
    "releaseDate": "2026-02-13",
    "rating": 7.1,
    "episodes": [
      {
        "id": "17uJ4s9YYAl-qhFR8Vudmdfxm8wc_JR8g",
        "type": "file",
        "title": "Good.Luck.Have.Fun.Dont.Die.2025.1080p.AMZN.REPACK.WEB-DL.English.DDP.5.1.Atmos.x264-SCOPE",
        "url": "https://drive.google.com/drive/folders/17uJ4s9YYAl-qhFR8Vudmdfxm8wc_JR8g",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1TjpF8p4CiuctpfsXTyuR1Z8-GdnN17TY",
        "type": "file",
        "title": "Good.Luck.Have.Fun.Dont.Die.2025.1080p.AMZN.REPACK.WEB-DL.English.DDP.5.1.Atmos.x264-SCOPE (1).mkv",
        "url": "https://drive.google.com/file/d/1TjpF8p4CiuctpfsXTyuR1Z8-GdnN17TY/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      },
      {
        "id": "1Tv9MiayJqbr8drWeiONGLPys-Sb1NFhO",
        "type": "file",
        "title": "Good.Luck.Have.Fun.Dont.Die.2025.1080p.AMZN.REPACK.WEB-DL.English.DDP.5.1.Atmos.x264-SCOPE.mkv",
        "url": "https://drive.google.com/file/d/1Tv9MiayJqbr8drWeiONGLPys-Sb1NFhO/view?usp=drivesdk",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1Gh_aaDxdCXFWTLvxlNW4aAihRDrhvbpx",
        "type": "file",
        "title": "Good.Luck.Have.Fun.Dont.Die.2025.1080p.AMZN.REPACK.WEB-DL.English.DDP.5.1.Atmos.x264-SCOPE (1)",
        "url": "https://drive.google.com/drive/folders/1Gh_aaDxdCXFWTLvxlNW4aAihRDrhvbpx",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-goat",
    "type": "folder",
    "title": "Goat",
    "displayTitle": "GOAT",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/wfuqMlaExcoYiUEvKfVpUTt1v4u.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/vcM0CWnMGdOo6ty1iyt7zE1jtd6.jpg",
    "overview": "A small goat with big dreams gets a once-in-a-lifetime shot to join the pros and play roarball, a high-intensity, co-ed, full-contact sport dominated by the fastest, fiercest animals in the world.",
    "releaseDate": "2026-02-11",
    "rating": 8,
    "episodes": [
      {
        "id": "16Ug4UKiC0CBbZe4dWEdallYhwuYZPOUr",
        "type": "file",
        "title": "Goat (2026) 2160p 10bit SDR iTunes WEB-DL HEVC x265 [Hindi AMZN DDP 5.1 640kbps + English DDP Atmos 5.1] ESub-(CR7-4kHdHub)",
        "url": "https://drive.google.com/drive/folders/16Ug4UKiC0CBbZe4dWEdallYhwuYZPOUr",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "18tvztU9HoZa2a0fhRnU_1CHU3PCEtMZx",
        "type": "file",
        "title": "Goat (2026) 2160p 10bit SDR iTunes WEB-DL HEVC x265 [Hindi AMZN DDP 5.1 640kbps + English DDP Atmos 5.1] ESub-(CR7-4kHdHub).mkv",
        "url": "https://drive.google.com/file/d/18tvztU9HoZa2a0fhRnU_1CHU3PCEtMZx/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-eternity",
    "type": "folder",
    "title": "Eternity",
    "displayTitle": "Eternity",
    "color": "bg-[#bde0fe]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/yiwGcjfDKXD5PqQnyKUU9kspWQQ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/fuacZLpnohQtLD0AhtCErcPVL98.jpg",
    "overview": "In an afterlife where souls have one week to decide where to spend eternity, Joan is faced with the impossible choice between the man she spent her life with and her first love, who died young and has waited decades for her to arrive.",
    "releaseDate": "2025-11-10",
    "rating": 7.1,
    "episodes": [
      {
        "id": "1xoZzFAfKurVF0L1SmcPRZvdUIP2L2LH5",
        "type": "file",
        "title": "Eternity.2025.1080p.AMZN.WEB-DL.DDP5.1.Atmos.H.264-4kHDHub.com",
        "url": "https://drive.google.com/drive/folders/1xoZzFAfKurVF0L1SmcPRZvdUIP2L2LH5",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "16ASQbAIJkdlq2zvxLPP_FrPIu5mu9V-0",
        "type": "file",
        "title": "Eternity.2025.1080p.AMZN.WEB-DL.DDP5.1.Atmos.H.264-4kHDHub.com.mkv",
        "url": "https://drive.google.com/file/d/16ASQbAIJkdlq2zvxLPP_FrPIu5mu9V-0/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-eko",
    "type": "folder",
    "title": "Eko",
    "displayTitle": "Eko",
    "color": "bg-[#ffafcc]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/tXdFEmtqLm8tewIErDJgnbTS9qs.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/1NegG8bZRn3Fc1wluAbMeR19rym.jpg",
    "overview": "In the misty hills of Kaattukunnu, an aging woman and her servant boy struggle to survive the ghosts of the past, as the hunt for Kuriachan — a legendary dog breeder and outlaw — blurs the line between myth, memory, and vengeance, revealing that even in absence, he still rules the hills.",
    "releaseDate": "2025-11-21",
    "rating": 7.4,
    "episodes": [
      {
        "id": "1dJ-m2hiKbM9lUR4KJNQ4yA50ulKAToAK",
        "type": "file",
        "title": "Eko.2025.1080p.NF.WEB-DL.Hindi-Multi.DDP5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1dJ-m2hiKbM9lUR4KJNQ4yA50ulKAToAK",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1u5-Acxx61PeaWOC_cmoAxzZh0jG9WlGC",
        "type": "file",
        "title": "Eko.2025.1080p.NF.WEB-DL.Hindi-Multi.DDP5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1u5-Acxx61PeaWOC_cmoAxzZh0jG9WlGC/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-dude",
    "type": "folder",
    "title": "Dude",
    "displayTitle": "Dude",
    "color": "bg-[#ffc8dd]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/oLUbL4RtynlTtKd1byseeOCkIZO.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/kDRkOFPkjYjubhiIcvurBKuLSRI.jpg",
    "overview": "Childhood friends Agan and Kural are inseparable. When Kural encounters romantic troubles, Agan must balance his hidden feelings for her with his desire to ensure her happiness.",
    "releaseDate": "2025-10-17",
    "rating": 5.6,
    "episodes": [
      {
        "id": "17RgqHWQlpDMel5zmEUx3_5aPwwQNvZmN",
        "type": "file",
        "title": "Dude.2025.4K-2160p.SDR.10Bit.NF.WEB-DL.Hindi-Multi.DDP5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/17RgqHWQlpDMel5zmEUx3_5aPwwQNvZmN",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1W7YJvScGqSW7p68ncKhw_yw56P914PFo",
        "type": "file",
        "title": "Dude.2025.4K-2160p.SDR.10Bit.NF.WEB-DL.Hindi-Multi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1W7YJvScGqSW7p68ncKhw_yw56P914PFo/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-doraemon-the-movie---nobitas-new-dinosaur",
    "type": "folder",
    "title": "Doraemon The Movie - Nobitas New Dinosaur",
    "displayTitle": "Doraemon: Nobita's New Dinosaur",
    "color": "bg-[#90f1ef]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/wxCZmXRJa8hSv1Tpih8TBSR4o6b.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/9aWXBrBe9ZnejsgGvDuN70prKEG.jpg",
    "overview": "Nobita accidentally finds a fossil dinosaur egg mixed with rocks in the dinosaur fossil exhibition site that he had visited before. He returns it to its original state with the 'time blanket'.",
    "releaseDate": "2020-08-07",
    "rating": 7.3,
    "episodes": [
      {
        "id": "1_FaQuSGOcyeLoIvXzChDe05LuxHH1pZg",
        "type": "file",
        "title": "Doraemon the Movie - Nobitas New Dinosaur (2020) 1080p 10bit BluRay HEVC x265 [Hindi-Tamil-Telugu TV-DL DDP 2.0 224kbps + Japanese DDP 7.1] ESub-(TPN-4kHdHub)",
        "url": "https://drive.google.com/drive/folders/1_FaQuSGOcyeLoIvXzChDe05LuxHH1pZg",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1dlSWXvw4RP73FodJvmdDI6rr2pkvFgi3",
        "type": "file",
        "title": "Doraemon the Movie - Nobitas New Dinosaur (2020) 1080p 10bit BluRay HEVC x265 [Hindi-Tamil-Telugu TV-DL DDP 2.0 224kbps + Japanese DDP 7.1] ESub-(TPN-4kHdHub).mkv",
        "url": "https://drive.google.com/file/d/1dlSWXvw4RP73FodJvmdDI6rr2pkvFgi3/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-doraemon-nobita's-earth-symphony",
    "type": "folder",
    "title": "Doraemon Nobita's Earth Symphony",
    "displayTitle": "Doraemon: Nobita's Earth Symphony",
    "color": "bg-[#ff70a6]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/1W5Kg4K27U3dx9Kxb8DaE6WFLHI.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/Z3mSxuPRNiFYxf1LBoGz3YrJzC.jpg",
    "overview": "When a malevolent entity intent on eradicating music from the world surfaces, Nobita and his friends must unite with supernatural companions to safeguard the planet.",
    "releaseDate": "2024-03-01",
    "rating": 6.7,
    "episodes": [
      {
        "id": "1LC_mF4tFTz278DT9NhQ06bIRGzlasV42",
        "type": "file",
        "title": "Doraemon Nobita's Earth Symphony (2024) 1080p BluRay [Hindi DD 2.0 + Japanese DD 5.1] x264 (WiKi-4kHdHub.com)",
        "url": "https://drive.google.com/drive/folders/1LC_mF4tFTz278DT9NhQ06bIRGzlasV42",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1JqNDu04McDvukN-lP2WDl-m8Hb5TG43j",
        "type": "file",
        "title": "Doraemon Nobita's Earth Symphony (2024) 1080p BluRay [Hindi DD 2.0 + Japanese DD 5.1] x264 (WiKi-4kHdHub.com).mkv",
        "url": "https://drive.google.com/file/d/1JqNDu04McDvukN-lP2WDl-m8Hb5TG43j/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-dies-irae",
    "type": "folder",
    "title": "Dies Irae",
    "displayTitle": "Dies Irae",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/s3mYEtTVUIU05ampe0rV3lCJ5eQ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/96RSnU8iIxB6OSYkN8ZksfQgZns.jpg",
    "overview": "'Dies Irae' from Wolfgang Amadeus Mozart's Requiem. This is a fully original film impression, realized using the technique of painting animation performed directly under the camera (each frame will be painted with oil paints on stretcher bars). The film's script is inspired by the Apocalypse of St. John from the New Testament. Jasińska creates an impressionistic story around the vision of the four horses and riders of the Apocalypse.",
    "releaseDate": "2006-10-31",
    "rating": null,
    "episodes": [
      {
        "id": "1P1Mlr71dU4ziYwz4DUqV0PcbZSrO-BmO",
        "type": "file",
        "title": "Dies.Irae.2025.4K-2160p.SDR.JHS.WEB-DL.Hindi-Multi.DDP5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1P1Mlr71dU4ziYwz4DUqV0PcbZSrO-BmO",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1ZZHb-cR0R0Jda6OCJfQ4Qoa0bBL6ugNn",
        "type": "file",
        "title": "Dies.Irae.2025.4K-2160p.SDR.JHS.WEB-DL.Hindi-Multi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1ZZHb-cR0R0Jda6OCJfQ4Qoa0bBL6ugNn/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      },
      {
        "id": "1wuZKWbL3mZ_pQwwu51YARaJkP41A0j8v",
        "type": "file",
        "title": "Dies.Irae.2025.1080p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1wuZKWbL3mZ_pQwwu51YARaJkP41A0j8v",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1I89OC95IUYcVKe3yn-XAEPozCN0yVXOL",
        "type": "file",
        "title": "Dies.Irae.2025.1080p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1I89OC95IUYcVKe3yn-XAEPozCN0yVXOL/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-dhadak-2",
    "type": "folder",
    "title": "Dhadak-2",
    "displayTitle": "Dhadak 2",
    "color": "bg-[#cdb4db]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/1XoyvBhNNdDlN5HKxWEAzhIOYSU.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/t2lCQMpEIpXKRAFksNEQzAPIF4r.jpg",
    "overview": "When Neelesh, an idealistic law student from a marginalised section of society, steps into a prestigious institution, he is thrust into a world that doesn't reflect his own. His friendship with Vidhi offers hope-until a wave of tragedy exposes the deep-rooted hierarchies he tried to outrun. He must confront the invisible forces that shape who we are allowed to become and who we are allowed to love.",
    "releaseDate": "2025-08-01",
    "rating": 6.9,
    "episodes": [
      {
        "id": "1zx8x06MgmSpd4gHD1w4T0ZL7LSrTVnE2",
        "type": "file",
        "title": "Dhadak-2.2025.1080p.Hindi.WEB-DL.5.1.ESubs.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1zx8x06MgmSpd4gHD1w4T0ZL7LSrTVnE2",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1khdnf3I5WggtZICeyFlpjbRvTZJWO-1s",
        "type": "file",
        "title": "Dhadak-2.2025.1080p.Hindi.WEB-DL.5.1.ESubs.x264-HDHub4u.Ms (1).mkv",
        "url": "https://drive.google.com/file/d/1khdnf3I5WggtZICeyFlpjbRvTZJWO-1s/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1pXyfQGhbLX9RuSoikPdC8__PPAsEuJfb",
        "type": "file",
        "title": "Dhadak-2.2025.1080p.Hindi.WEB-DL.5.1.ESubs.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1pXyfQGhbLX9RuSoikPdC8__PPAsEuJfb/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1TCVUxIvc0NKi6EbFtWMiIc0ClJL3Hjm1",
        "type": "file",
        "title": "Dhadak-2.2025.1080p.Hindi.WEB-DL.5.1.ESubs.x264-HDHub4u.Ms (1)",
        "url": "https://drive.google.com/drive/folders/1TCVUxIvc0NKi6EbFtWMiIc0ClJL3Hjm1",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-colour-photo",
    "type": "folder",
    "title": "Colour Photo",
    "displayTitle": "Colour Photo",
    "color": "bg-[#bde0fe]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/c6P4zWRUbyoknRSBr1LUR3rzJX9.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/nV0LSOcrdjPtTc4NmR1x33Wc64U.jpg",
    "overview": "Jayakrishna is a dark-skinned guy who falls head over heels on Deepu but keeps his feelings to himself. As time passes by, a gang in his college beats him up and this issue brings Deepu closer to him. Slowly the friendship turns into love and this does not go well with Deepu’s brother Rama Raju. The rest of the story is as to how the couple reunites after facing several problems.",
    "releaseDate": "2020-10-23",
    "rating": 7.4,
    "episodes": [
      {
        "id": "17s36MEjJL79cjtPfmQUyAONuYJji7c-1",
        "type": "file",
        "title": "Colour.Photo.2020.1080p.WEB-DL.Hindi.ORG.2.0-Telugu.ESub.x264-HDHub4u.Tv",
        "url": "https://drive.google.com/drive/folders/17s36MEjJL79cjtPfmQUyAONuYJji7c-1",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1YwsL1Ax1uwnXmcvW8TxhjCJ9-uI1fZ_V",
        "type": "file",
        "title": "Colour.Photo.2020.1080p.WEB-DL.Hindi.ORG.2.0-Telugu.ESub.x264-HDHub4u.Tv.mkv",
        "url": "https://drive.google.com/file/d/1YwsL1Ax1uwnXmcvW8TxhjCJ9-uI1fZ_V/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-chatha-pacha-the-ring-of-rowdies",
    "type": "folder",
    "title": "Chatha Pacha The Ring Of Rowdies",
    "displayTitle": "Chatha Pacha: The Ring of Rowdies",
    "color": "bg-[#ffafcc]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/wYXy20uC7aW7ArJJDRWR5E8dDL1.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/7ocFvtRnNXwrNJLJRWa0kKVPRW0.jpg",
    "overview": "In the heart of Fort Kochi, three brothers and their crew of unlikely misfits stumble into the wild world of WWE-style costumed wrestling. What begins as a scrappy hustle soon explodes into a riot of masks, egos, and full-blown madness, all set against the backdrop of a city that never plays by the rules. But can their brotherhood survive when the real fight begins outside the ropes?",
    "releaseDate": "2026-01-22",
    "rating": 5.8,
    "episodes": [
      {
        "id": "13xlF6ZlV8IQeGOVFxqpAWCHrRnhAwLMm",
        "type": "file",
        "title": "Chatha.Pacha.The.Ring.of.Rowdies.2026.1080p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/13xlF6ZlV8IQeGOVFxqpAWCHrRnhAwLMm",
        "color": "bg-[#ffde00]",
        "poster": null
      },
      {
        "id": "1WLFMY8tTC6Paz1O01UnrhDkTgCWL5SNW",
        "type": "file",
        "title": "Chatha.Pacha.The.Ring.of.Rowdies.2026.1080p.WEB-DL.Hindi.5.1-Malayalam.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1WLFMY8tTC6Paz1O01UnrhDkTgCWL5SNW/view?usp=drivesdk",
        "color": "bg-[#cdb4db]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-bugonia",
    "type": "folder",
    "title": "Bugonia",
    "displayTitle": "Bugonia",
    "color": "bg-[#90f1ef]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/rSdOua3wKMEaFWDcKAYWRjXQWOt.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/tN3pTxkQoP96wtaEahYuRVdUWb2.jpg",
    "overview": "Two conspiracy obsessed young men kidnap the high-powered CEO of a major company, convinced that she is an alien intent on destroying planet Earth.",
    "releaseDate": "2025-10-23",
    "rating": 7.3,
    "episodes": [
      {
        "id": "1Wc8xBaaNcUGU5VSc1JvYqgnFbf_Znno1",
        "type": "file",
        "title": "Bugonia (2025) 2160p AMZN WEB-DL HEVC [Hindi DDP 5.1 + English DDPA 5.1] x265 (FLUX-LUMiX)",
        "url": "https://drive.google.com/drive/folders/1Wc8xBaaNcUGU5VSc1JvYqgnFbf_Znno1",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1AxRyufJIvet7dvL0rSnU2e7BrdbtVmtb",
        "type": "file",
        "title": "Bugonia (2025) 2160p AMZN WEB-DL HEVC [Hindi DDP 5.1 + English DDPA 5.1] x265 (FLUX-LUMiX).mkv",
        "url": "https://drive.google.com/file/d/1AxRyufJIvet7dvL0rSnU2e7BrdbtVmtb/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-bait-s01-1--1-h-264--com",
    "type": "folder",
    "title": "Bait S01 1- 1 H 264- Com",
    "displayTitle": "Bait S01 1- 1 H 264- Com",
    "color": "bg-[#ff70a6]",
    "genre": "Movies",
    "poster": null,
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1eQUo0I1-kVCjR02NriGyxduW8xPYUzO8",
        "type": "file",
        "title": "Bait.S01.1080p.AMZN.WEB-DL.Hindi.DDP5.1-English.DDP5.1.H.264-4kHdHub.Com",
        "url": "https://drive.google.com/drive/folders/1eQUo0I1-kVCjR02NriGyxduW8xPYUzO8",
        "color": "bg-[#90f1ef]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-badass-ravikumar",
    "type": "folder",
    "title": "Badass-ravikumar",
    "displayTitle": "Badass-ravikumar",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": null,
    "backdrop": null,
    "overview": "",
    "releaseDate": "2025-01-01",
    "rating": null,
    "episodes": [
      {
        "id": "1ghRevlGesH59bDHhVpBZD3JtZMtY2lRc",
        "type": "file",
        "title": "BadAss-RaviKumar.2025.1080p.Hindi.DS4K.WEB-DL.5.1.HC-ESub.x264-HDHub4u.Tv",
        "url": "https://drive.google.com/drive/folders/1ghRevlGesH59bDHhVpBZD3JtZMtY2lRc",
        "color": "bg-[#ff70a6]",
        "poster": null
      },
      {
        "id": "17r7rjZYw8ladb9g-OFtw05aZcUUSLVHb",
        "type": "file",
        "title": "BadAss-RaviKumar.2025.1080p.Hindi.DS4K.WEB-DL.5.1.HC-ESub.x264-HDHub4u.Tv.mkv",
        "url": "https://drive.google.com/file/d/17r7rjZYw8ladb9g-OFtw05aZcUUSLVHb/view?usp=drivesdk",
        "color": "bg-[#ffde00]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-bad-girl",
    "type": "folder",
    "title": "Bad Girl",
    "displayTitle": "Bad Girl",
    "color": "bg-[#cdb4db]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/kqXK1EI5G5yVEQNyrbakWeewZ7F.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/dRKSzWHd0llleTD75B9MXU2QraF.jpg",
    "overview": "Bad girl Amy is given one last chance by her adoptive parents, who think her friendship with local girl Chloe is a step in the right direction. But when Amy discovers that Chloe harbors a dark secret, she finds herself fighting for her life.",
    "releaseDate": "2016-08-11",
    "rating": 6,
    "episodes": [
      {
        "id": "15GWaBW3-OKa-TlTj1-HC04jXyNExuE7G",
        "type": "file",
        "title": "Bad.Girl.2025.4K-2160p.SDR.JHS.WEB-DL.Hindi-Multi.DDP5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/15GWaBW3-OKa-TlTj1-HC04jXyNExuE7G",
        "color": "bg-[#cdb4db]",
        "poster": null
      },
      {
        "id": "1iVqAkkLw8m0kImH-Rdwm1qxrHKMrShdr",
        "type": "file",
        "title": "Bad.Girl.2025.4K-2160p.SDR.JHS.WEB-DL.Hindi-Multi.DDP5.1.HEVC.x265-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1iVqAkkLw8m0kImH-Rdwm1qxrHKMrShdr/view?usp=drivesdk",
        "color": "bg-[#a2d2ff]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-arcane-s02-5-1-esub--hdhub4u-tv",
    "type": "folder",
    "title": "Arcane S02 5 1 Esub -Hdhub4u Tv",
    "displayTitle": "Arcane S02 5 1 Esub -Hdhub4u Tv",
    "color": "bg-[#a2d2ff]",
    "genre": "Movies",
    "poster": null,
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "11DxE0jNeB5fJfkdiemtHiyQMDSDa_lSl",
        "type": "file",
        "title": "Arcane.S02.720p.English.WEB-DL.5.1.ESub.x264-HDHub4u.Tv",
        "url": "https://drive.google.com/drive/folders/11DxE0jNeB5fJfkdiemtHiyQMDSDa_lSl",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-arcane-s01-5-1-esub--hdhub4u-tv",
    "type": "folder",
    "title": "Arcane S01 5 1 Esub -Hdhub4u Tv",
    "displayTitle": "Arcane S01 5 1 Esub -Hdhub4u Tv",
    "color": "bg-[#bde0fe]",
    "genre": "Movies",
    "poster": null,
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1dbkgZEoPUgFSlMn2VL0Cr3WBAxjyIwOk",
        "type": "file",
        "title": "Arcane.S01.720p.English.BluRay.5.1.ESub.x264-HDHub4u.Tv",
        "url": "https://drive.google.com/drive/folders/1dbkgZEoPUgFSlMn2VL0Cr3WBAxjyIwOk",
        "color": "bg-[#ffafcc]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-andor-s02-5-1--5-1--hdhub4u-ms",
    "type": "folder",
    "title": "Andor S02 5 1- 5 1 -Hdhub4u Ms",
    "displayTitle": "Andor S02 5 1- 5 1 -Hdhub4u Ms",
    "color": "bg-[#ffafcc]",
    "genre": "Movies",
    "poster": null,
    "backdrop": null,
    "overview": "",
    "releaseDate": null,
    "rating": null,
    "episodes": [
      {
        "id": "1YmUxauWnjwB4PXuD0puyyFQFPCq0mx1p",
        "type": "file",
        "title": "Andor.S02.1080p.10Bit.WEB-DL.Hindi.5.1-English.5.1.HEVC.x265-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1YmUxauWnjwB4PXuD0puyyFQFPCq0mx1p",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-aaromaley",
    "type": "folder",
    "title": "Aaromaley",
    "displayTitle": "Aaromaley",
    "color": "bg-[#ffc8dd]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/80YOW8UVr1ublMX2Q638MCdS2Q4.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/sBkt74K37VWbsAyuNe6Rk8PBvLm.jpg",
    "overview": "Ajith, a romantic dreamer faces reality when forced to work at a matchmaking agency under Anjali,a pragmatic, grounded woman, devoid of dreamy illusions. Their conflicting ideologies become the foundation of a relationship that’s as charming as it is unfiltered.",
    "releaseDate": "2025-11-07",
    "rating": 6.8,
    "episodes": [
      {
        "id": "1_PLDsOhZ65Ld4mmJ4fTdJlu1gtoAUt2g",
        "type": "file",
        "title": "Aaromaley.2025.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1_PLDsOhZ65Ld4mmJ4fTdJlu1gtoAUt2g",
        "color": "bg-[#90f1ef]",
        "poster": null
      },
      {
        "id": "1_wAm02ggaIfGpQ8yIwBt40QCiIJuh0Y_",
        "type": "file",
        "title": "Aaromaley.2025.1080p.DS4K.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1_wAm02ggaIfGpQ8yIwBt40QCiIJuh0Y_/view?usp=drivesdk",
        "color": "bg-[#ff70a6]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-3bhk",
    "type": "folder",
    "title": "3bhk",
    "displayTitle": "3BHK",
    "color": "bg-[#ff70a6]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/njq3p81KoTVd0lWqGeudId7WwUn.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/kCC8cxu23zctMenwXIS3EC2hJnn.jpg",
    "overview": "A middle-class family battles financial hurdles and personal setbacks while pursuing their dream of owning a home in the bustling city.",
    "releaseDate": "2025-07-04",
    "rating": 7.1,
    "episodes": [
      {
        "id": "1pp0Gsr3mgkYZs5s2ANk1OJhwi7ypUXu1",
        "type": "file",
        "title": "3BHK.2025.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1pp0Gsr3mgkYZs5s2ANk1OJhwi7ypUXu1",
        "color": "bg-[#a2d2ff]",
        "poster": null
      },
      {
        "id": "1to-mwzFMW9pLcmIySMP9uthFvpk12OmW",
        "type": "file",
        "title": "3BHK.2025.1080p.WEB-DL.Hindi.5.1-Tamil.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1to-mwzFMW9pLcmIySMP9uthFvpk12OmW/view?usp=drivesdk",
        "color": "bg-[#bde0fe]",
        "poster": null
      }
    ]
  },
  {
    "id": "series-28-years-later-the-bone-temple",
    "type": "folder",
    "title": "28 Years Later The Bone Temple",
    "displayTitle": "28 Years Later: The Bone Temple",
    "color": "bg-[#ffde00]",
    "genre": "Movies",
    "poster": "https://image.tmdb.org/t/p/w500/kK1BGkG3KAvWB0WMV1DfOx9yTMZ.jpg",
    "backdrop": "https://image.tmdb.org/t/p/w1280/hHDNOlATHhre4eZ7aYz5cdyJLik.jpg",
    "overview": "Dr. Kelson finds himself in a shocking new relationship - with consequences that could change the world as they know it - and Spike's encounter with Jimmy Crystal becomes a nightmare he can't escape.",
    "releaseDate": "2026-01-14",
    "rating": 7.1,
    "episodes": [
      {
        "id": "1E2mBt9r-NkD07wcOUL-ghmZnD19sD7fB",
        "type": "file",
        "title": "28.Years.Later.The.Bone.Temple.2026.1080p.WEB-DL.Hindi.5.1-English.5.1.ESub.x264-HDHub4u.Ms",
        "url": "https://drive.google.com/drive/folders/1E2mBt9r-NkD07wcOUL-ghmZnD19sD7fB",
        "color": "bg-[#ffafcc]",
        "poster": null
      },
      {
        "id": "1P3idnth1b9WCQBUEP16UAqsVJZvBODMQ",
        "type": "file",
        "title": "28.Years.Later.The.Bone.Temple.2026.1080p.WEB-DL.Hindi.5.1-English.5.1.ESub.x264-HDHub4u.Ms.mkv",
        "url": "https://drive.google.com/file/d/1P3idnth1b9WCQBUEP16UAqsVJZvBODMQ/view?usp=drivesdk",
        "color": "bg-[#ffc8dd]",
        "poster": null
      }
    ]
  }
];

export const GENRES = ['Anime', 'TV Series', 'Movies'] as const;
