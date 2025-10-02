// Importamos Bootstrap desde node_modules
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";
import { Spotify } from "./application/mini-spotify";

let spotify = new Spotify();

document.addEventListener("DOMContentLoaded", async () => {
    spotify.renderAppSectionsButtons();
    spotify.displayCurrentSection();
    spotify.sectionInicio.loadDummyData();
    spotify.sectionInicio.renderRecommended();
    spotify.sectionInicio.renderPlayList();
    console.log(spotify);
});

