const mainSection = document.getElementById("main-section");
const dropDown = document.getElementById("dropdown");
const categorySelect = document.getElementById("category-dropdown");
const viewButton = document.getElementById("view-category-button");
const addBookmarkButton = document.getElementById("add-bookmark-button");

const formSection = document.getElementById("form-section");
const categoryName = document.querySelector(".category-name");
const inputId = document.getElementById("name");
const inputUrl = document.getElementById("url");

const closeButton = document.getElementById("close-form-button");
const addButton = document.getElementById("add-bookmark-button-form");

const bookmarksList = document.getElementById("bookmarks-list-section");
const closeListButton = document.getElementById("close-list-button");
const deleteBookmarkButton = document.getElementById("delete-bookmark-button");

const getBookmarks = (bookmarks) => {
  bookmarks = JSON.parse(localStorage.getItem("data")) || [];

  return bookmarks;
};

const displayOrCloseForm = () => {
  formSection.classList.toggle("hidden");
  if (formSection.classList.contains("hidden")) {
    mainSection.classList.remove("hidden");
  } else {
    mainSection.classList.add("hidden");
  }
};

addBookmarkButton.addEventListener("click", () => {
  const categorySelection =
    categorySelect.options[categorySelect.selectedIndex].text;
  categoryName.innerText = categorySelection;
  displayOrCloseForm();
  /*
   let categorySelection = categorySelect.value;
  categoryName.innerText = categorySelection;
 
*/
});

closeButton.addEventListener("click", () => {
  displayOrCloseForm();
});
