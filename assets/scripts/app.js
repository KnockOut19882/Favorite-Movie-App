const headerAddMovieButton = document.querySelector("header button");
const addMovieModal = document.getElementById("add-modal");
const backdropDiv = document.getElementById("backdrop");
const cancelButton = document.querySelector("#add-modal .btn--passive");

const cancelMovie = () => {
  // if (backdropDiv.classList.contains("visible")) {
  //   backdropDiv.classList.remove("visible");
  //   if (addMovieModal.classList.contains("visible")) {
  //     addMovieModal.classList.remove("visible");
  //   }
  // }
  toggleMovieModal();
};

const toggleBackdrop = () => {
  backdropDiv.classList.toggle("visible");
};

const toggleMovieModal = () => {
  addMovieModal.classList.toggle("visible");
  toggleBackdrop();
};

const backdropHandler = () => {
  toggleMovieModal();
};

headerAddMovieButton.addEventListener("click", toggleMovieModal);
backdropDiv.addEventListener("click", backdropHandler);
cancelButton.addEventListener("click", cancelMovie);
