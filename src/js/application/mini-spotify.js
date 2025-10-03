export class Spotify {
  title = "Mini Spotify";
  sections = ["Inicio", "Música", "Podcast", "Playlist"];
  appSectionButtonSelector = "#app-sections-buttons";
  currentSection = "Inicio";
  sectionInicio = new SectionInicio(this);
  sectionMusica = new SectionMusica(this);
  SectionPlayList = new SectionPlayList(this);

  renderAppSectionsButtons() {
    let buttonsContainer = document.querySelector(
      this.appSectionButtonSelector
    );
    buttonsContainer.innerHTML = "";
    this.sections.forEach((section) => {
      let btnSection = document.createElement("button");
      btnSection.className =
        "btn-menu d-flex align-items-center justify-content-center";
      btnSection.innerHTML = section;
      buttonsContainer.appendChild(btnSection);
      btnSection.addEventListener("click", (e) => {
        this.currentSection = section;
        this.displayCurrentSection();
      });
    });
  }

  displayCurrentSection() {
    let sectionsElements = document.querySelectorAll("section");
    sectionsElements.forEach((sectionElement) => {
      let idSectionElement = sectionElement.id;
      console.log(idSectionElement, this.currentSection);
      let result =
        idSectionElement.localeCompare(this.currentSection, undefined, {
          sensitivity: "base",
        }) === 0;
      console.log(result);
      if (result) {
        sectionElement.classList.remove("d-none");
      } else {
        sectionElement.classList.add("d-none");
      }
    });
  }
}

export class SectionInicio {
  dailyMix = {};
  recommended = [];
  playlistarray = [];
  foryouarray = [];
  topcharts = [];

  constructor (Spotify){
    this.Spotify = Spotify;
  }

  loadDummyData() {
    let playlist1 = new Playlist();
    let playlist2 = new Playlist();
    let playlist3 = new Playlist();

    let playlist4 = new Playlist();
    let playlist5 = new Playlist();
    let playlist6 = new Playlist();
    let playlist7 = new Playlist();

    const foryou1 = {
      title: "Descubrimientos",
      description: "Listas basadas en tu gusto",
      avatar: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Eliza",
    };
    const foryou2 = {
      title: "Mezcla diaria",
      description: "Canciones nuevas para ti",
      avatar: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Sadie",
    };
    const foryou3 = {
      title: "Boleritos Pop",
      description: "Romance a la antigüita",
      avatar: "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Ryker",
    };

    const topchart1 = {
      title: "Bar de Corazones Rotos",
      artista: "Daniela Spalla",
    };
    const topchart2 = { title: "Morena Mía", artista: "Miguel Bosé" };
    const topchart3 = {
      title: "Nos Hizo Falta Tiempo",
      artista: "Luis Miguel",
    };
    const topchart4 = { title: "Rosa Pastel", artista: "Belanova" };
    const topchart5 = { title: "Moscas en la Casa", artista: "Shakira" };

    /*for (let i=0;i<3;i++){
            let playlist = new Playlist();
            this.recommended.push(playlist);
    }*/
    playlist1.title = "Pop rising";
    playlist2.title = "Acoustic vibes";
    playlist3.title = "Lo Mejor de 2025";
    playlist4.title = "Mi lista 1";
    playlist5.title = "Relax";
    playlist6.title = "Road Trip";
    playlist7.title = "Workout";

    playlist1.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=George";
    playlist2.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Chase";
    playlist3.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Andrea";
    playlist4.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Eliza";
    playlist5.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Ryker";
    playlist6.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Sawyer";
    playlist7.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Sadie";

    this.recommended.push(playlist1);
    this.recommended.push(playlist2);
    this.recommended.push(playlist3);
    this.playlistarray.push(playlist4);
    this.playlistarray.push(playlist5);
    this.playlistarray.push(playlist6);
    this.playlistarray.push(playlist7);
    this.foryouarray.push(foryou1);
    this.foryouarray.push(foryou2);
    this.foryouarray.push(foryou3);
    this.topcharts.push(topchart1);
    this.topcharts.push(topchart2);
    this.topcharts.push(topchart3);
    this.topcharts.push(topchart4);
    this.topcharts.push(topchart5);

    console.log(this);
  }

  renderRecommended() {
    let recommendedconteiner = document.querySelector("#recommended-container");
    recommendedconteiner.innerHTML = "";
    this.recommended.forEach((recommendedItem) => {
      let recommendedDiv = document.createElement("div");
      recommendedDiv.className = "col";
      recommendedDiv.innerHTML = `<div class="playlist-card d-flex gap-2">
                <img src="${
                  recommendedItem.image
                }" class="rounded-album playlist-img"
                  alt="cover">
                <div>
                  <div class="fw-bold">${recommendedItem.title}</div>
                  <div class="muted small">Playlist • ${recommendedItem.getCountDummy()} canciones</div>
                </div>
              </div>`;
      recommendedconteiner.appendChild(recommendedDiv);
    });
  }

  renderPlayList() {
    let containerPlaylist = document.querySelector("#playlist-container");
    containerPlaylist.innerHTML = "";
    this.playlistarray.forEach((playlistitem) => {
      let playlistDiv = document.createElement("div");
      playlistDiv.className = "col";
      playlistDiv.innerHTML = `<div class="playlist-card d-flex gap-3 align-items-center">
                <img src="${playlistitem.image}"
                  class="rounded-album playlist-large-img" alt="cover">
                <div>
                  <div class="fw-bold">${playlistitem.title}</div>
                  <div class="muted small">${playlistitem.getCountDummy()} canciones</div>
                </div>
              </div>`;
      containerPlaylist.appendChild(playlistDiv);
    });
  }

  renderForYou() {
    let containerForYou = document.querySelector("#foryou-container");
    containerForYou.innerHTML = "";
    this.foryouarray.forEach((foryouitem) => {
      let forYouDiv = document.createElement("div");
      forYouDiv.className = "playlist-card d-flex gap-2 align-items-center";
      forYouDiv.innerHTML = `<img src="${foryouitem.avatar}"
                  class="rounded-album playlist-small-img" alt="mix">
                <div>
                  <div class="fw-bold">${foryouitem.title}</div>
                  <div class="muted small">${foryouitem.description}</div>
                </div>`;
      containerForYou.appendChild(forYouDiv);
    });
  }

  renderTopCharts() {
    let OlTopCharts = document.querySelector("#charts-ol");
    OlTopCharts.innerHTML = "";
    this.topcharts.forEach((topchart) => {
      let topchartLi = document.createElement("li");
      topchartLi.innerHTML = `${topchart.title} — ${topchart.artista}`;
      OlTopCharts.appendChild(topchartLi);
    });
  }
}

export class Playlist {
  title = "";
  image = "";
  songs = [];
  description = "";

  getCountDummy() {
    return Math.floor(Math.random() * 300) + 1;
  }
}

export class SectionMusica {
  dailyPlaylists = [];

   constructor (Spotify){
    this.Spotify = Spotify;
  }

  loadDummyDataMusic() {
    let playlistmusic1 = new Playlist();
    let playlistmusic2 = new Playlist();
    let playlistmusic3 = new Playlist();
    let playlistmusic4 = new Playlist();
    let playlistmusic5 = new Playlist();
    let playlistmusic6 = new Playlist();
    let playlistmusic7 = new Playlist();
    let playlistmusic8 = new Playlist();

    playlistmusic1.title = "Mix 1";
    playlistmusic2.title = "Mix 2";
    playlistmusic3.title = "Mix 3";
    playlistmusic4.title = "Mix 4"; 
    playlistmusic5.title = "Mix 5";
    playlistmusic6.title = "Mix 6";
    playlistmusic7.title = "Mix 7";
    playlistmusic8.title = "Mix 8";

    playlistmusic1.description = "Tus canciones favoritas";
    playlistmusic2.description = "Tus canciones favoritas";
    playlistmusic3.description = "Tus canciones favoritas";
    playlistmusic4.description = "Tus canciones favoritas";
    playlistmusic5.description = "Tus canciones favoritas";
    playlistmusic6.description = "Tus canciones favoritas";
    playlistmusic7.description = "Tus canciones favoritas";
    playlistmusic8.description = "Tus canciones favoritas";

    playlistmusic1.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=George";
    playlistmusic2.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Chase";
    playlistmusic3.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Andrea";
    playlistmusic4.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Eliza";
    playlistmusic5.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Ryker";
    playlistmusic6.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Sawyer";
    playlistmusic7.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Sadie";
    playlistmusic8.image = "https://api.dicebear.com/9.x/fun-emoji/svg?seed=Sadie";

    this.dailyPlaylists.push(playlistmusic1);
    this.dailyPlaylists.push(playlistmusic2);
    this.dailyPlaylists.push(playlistmusic3);
    this.dailyPlaylists.push(playlistmusic4);
    this.dailyPlaylists.push(playlistmusic5);
    this.dailyPlaylists.push(playlistmusic6);
    this.dailyPlaylists.push(playlistmusic7);
    this.dailyPlaylists.push(playlistmusic8);

    console.log(this);
  }

  /*<div id="playlistmusic-container" class="row g-3">
          <div class="col-12 col-md-6 col-lg-3">
            <div class="daily-card d-flex gap-2 align-items-center position-relative">
              <img src="https://api.dicebear.com/9.x/fun-emoji/svg?seed=George" class="daily-img" alt="cover">
              <div class="card-body">
                <h5 class="card-title">Mix 1</h5>
                <p class="card-text">Tus canciones favoritas</p>
              </div>
              <button class="daily-play-btn"><i class="bi bi-play-fill"></i></button>
            </div>
          </div>
</div>*/
  renderPlayListMusic(){
    let containerPlaylistMusic = document.querySelector("#playlistmusic-container");
    containerPlaylistMusic.innerHTML = ""; 
    this.dailyPlaylists.forEach((dailyItem) => {
        let dailyPlaylistDiv = document.createElement("div");
        dailyPlaylistDiv.className = "col-12 col-md-6 col-lg-3";
        dailyPlaylistDiv.innerHTML = `<div class="daily-card d-flex gap-2 align-items-center position-relative">
              <img src="${dailyItem.image}" class="daily-img" alt="cover">
              <div class="card-body">
                <h5 class="card-title">${dailyItem.title}</h5>
                <p class="card-text">${dailyItem.description}</p>
              </div>
              <button class="daily-play-btn"><i class="bi bi-play-fill"></i></button>
            </div>`;
        dailyPlaylistDiv.querySelector(".daily-play-btn").addEventListener("click", (e) =>{
            this.Spotify.currentSection = "Playlist";
            console.log(this.Spotify.currentSection);
            this.Spotify.displayCurrentSection();
            this.Spotify.SectionPlayList.playlist = dailyItem;
            this.Spotify.SectionPlayList.renderPlayList();
        });
        containerPlaylistMusic.appendChild(dailyPlaylistDiv);
    });
  }
}

export class SectionPlayList {
    playlist;

    constructor (Spotify){
    this.Spotify = Spotify;
  }

  renderPlayList() {
    let titlePlaylist = document.querySelector("#title-Playlist");
    titlePlaylist.innerHTML = this.playlist.title;
    let imgPlaylist = document.querySelector("#img-Playlist");
    imgPlaylist.src = this.playlist.image;
    let descriptionPlaylist = document.querySelector("#description-Playlist");
    descriptionPlaylist.innerHTML = this.playlist.description; 
  }
}