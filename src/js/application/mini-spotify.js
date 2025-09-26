export class Spotify{
    title = "Mini Spotify";
    sections =["Inicio", "Música", "Podcast", "Playlist"];
    appSectionButtonSelector ="#app-sections-buttons";
    currentSection = "Inicio";
    sectionInicio;

    renderAppSectionsButtons(){
        let buttonsContainer = document.querySelector(this.appSectionButtonSelector);
        buttonsContainer.innerHTML="";
        this.sections.forEach((section)=>{
            let btnSection = document.createElement("button");
            btnSection.className="btn-menu d-flex align-items-center justify-content-center";
            btnSection.innerHTML=section;
            buttonsContainer.appendChild(btnSection);
            btnSection.addEventListener("click", (e)=>{
                this.currentSection=section;
                this.displayCurrentSection();
            })
        });
    }

    displayCurrentSection(){
        let sectionsElements = document.querySelectorAll("section");
        sectionsElements.forEach((sectionElement)=>{
            let idSectionElement = sectionElement.id;
            console.log(idSectionElement, this.currentSection);
            let result=idSectionElement.localeCompare(this.currentSection, undefined, { sensitivity: 'base' }) === 0;
            console.log(result);
            if(result){
                sectionElement.classList.remove("d-none");
            }
            else{
                sectionElement.classList.add("d-none");
            }
        });
    }
}

export class SectionInicio{
    
}

