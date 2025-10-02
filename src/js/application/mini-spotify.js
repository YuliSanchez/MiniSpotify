export class Spotify {
  title = "Mini Spotify";
  sections = ["Inicio", "Música", "Podcast", "Playlist"];
  appSectionButtonSelector = "#app-sections-buttons";
  currentSection = "Inicio";
  sectionInicio = new SectionInicio();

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
  
  loadDummyData() {
    let playlist1 = new Playlist();
    let playlist2 = new Playlist();
    let playlist3 = new Playlist();

    let playlist4 = new Playlist();
    let playlist5 = new Playlist();
    let playlist6 = new Playlist();
    let playlist7 = new Playlist();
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

  /*<div id="playlist-container" class="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3">
            <div class="col">
              <div class="playlist-card d-flex gap-3 align-items-center">
                <img src="https://api.dicebear.com/9.x/fun-emoji/svg?seed=Eliza"
                  class="rounded-album playlist-large-img" alt="cover">
                <div>
                  <div class="fw-bold">Mi lista 1</div>
                  <div class="muted small">20 canciones</div>
                </div>
              </div>
            </div>
          </div> */
  renderPlayList() {
    let containerPlaylist= document.querySelector("#playlist-container");
    containerPlaylist.innerHTML=""; 
    this.playlistarray.forEach((playlistitem) =>{
        let playlistDiv = document.createElement("div");
        playlistDiv.className ="col";
        playlistDiv.innerHTML=`<div class="playlist-card d-flex gap-3 align-items-center">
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
}

export class Playlist {
  title = "";
  image = "";
  songs = [];

  getCountDummy() {
    return Math.floor(Math.random() * 300) + 1;
  }
}
