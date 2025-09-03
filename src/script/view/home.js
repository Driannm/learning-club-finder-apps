import Utils from "../utils.js";
import Clubs from "../data/local/clubs.js";
<<<<<<< HEAD

const home = () => {
  const searchFormElement = document.querySelector("#searchForm");
=======
import SportsApi from "../data/remote/sports-api.js";

const home = () => {
  const searchFormElement = document.querySelector("search-bar");
>>>>>>> c0a65af (chore: initial commit for Club Finder App project)

  const clubListContainerElement = document.querySelector("#clubListContainer");
  const clubQueryWaitingElement =
    clubListContainerElement.querySelector(".query-waiting");
  const clubLoadingElement =
    clubListContainerElement.querySelector(".search-loading");
<<<<<<< HEAD
  const clubListElement = clubListContainerElement.querySelector(".club-list");
  const listElement = clubListElement.querySelector(".list");
=======
  const clubListElement = clubListContainerElement.querySelector("club-list");
  const clubSearchErrorElement =
    clubListContainerElement.querySelector("club-search-error");
>>>>>>> c0a65af (chore: initial commit for Club Finder App project)

  const showSportClub = (query) => {
    showLoading();

<<<<<<< HEAD
    const result = Clubs.searchClub(query);
    displayResult(result);

    showClubList();
=======
    SportsApi.searchClub(query)
      .then((result) => {
        displayResult(result);

        showClubList();
      })
      .catch((error) => {
        clubSearchErrorElement.textContent = error.message;
        showSearchError();
      });
>>>>>>> c0a65af (chore: initial commit for Club Finder App project)
  };

  const onSearchHandler = (event) => {
    event.preventDefault();

<<<<<<< HEAD
    const query = event.target.elements.name.value;
=======
    const { query } = event.detail;
>>>>>>> c0a65af (chore: initial commit for Club Finder App project)
    showSportClub(query);
  };

  const displayResult = (clubs) => {
<<<<<<< HEAD
    const clubItems = clubs.map((club) => {
      return `
        <div class="card">
          <img
            class="fan-art-club"
            src="${club.strTeamBadge}" 
            alt="Fan Art: ${club.strTeam}"
          >
          <div class="club-info">
            <div class="club-info__title">
              <h2>${club.strTeam}</h2>
            </div>
            <div class="club-info__description">
              <p>${club.strDescriptionEN}</p>
            </div>
          </div>
        </div>
      `;
    });

    listElement.innerHTML = clubItems.join("");
=======
    const clubItemElements = clubs.map((club) => {
      const clubItemElement = document.createElement("club-item");
      clubItemElement.club = club;

      return clubItemElement;
    });

    Utils.emptyElement(clubListElement);
    clubListElement.append(...clubItemElements);
>>>>>>> c0a65af (chore: initial commit for Club Finder App project)
  };

  const showClubList = () => {
    Array.from(clubListContainerElement.children).forEach((element) => {
      Utils.hideElement(element);
    });
    Utils.showElement(clubListElement);
  };

  const showLoading = () => {
    Array.from(clubListContainerElement.children).forEach((element) => {
      Utils.hideElement(element);
    });
    Utils.showElement(clubLoadingElement);
  };

  const showQueryWaiting = () => {
    Array.from(clubListContainerElement.children).forEach((element) => {
      Utils.hideElement(element);
    });
    Utils.showElement(clubQueryWaitingElement);
  };

<<<<<<< HEAD
  searchFormElement.addEventListener("submit", onSearchHandler);
  showQueryWaiting();
};

export default home;
=======
  const showSearchError = () => {
    Array.from(clubListContainerElement.children).forEach((element) => {
      Utils.hideElement(element);
    });
    Utils.showElement(clubSearchErrorElement);
  };

  searchFormElement.addEventListener("search", onSearchHandler);
  showQueryWaiting();
};

export default home;
>>>>>>> c0a65af (chore: initial commit for Club Finder App project)
