const mainSection = document.getElementById("main-section");
const dropDown = document.getElementById("dropdown");
const categorySelect = document.getElementById("category-dropdown");
const viewButton = document.getElementById("view-category-button");
const addBookmarkButton = document.getElementById("add-bookmark-button");
const addBookmarkButtonForm = document.getElementById(
  "add-bookmark-button-form",
);

const formSection = document.getElementById("form-section");
const categoryName = document.querySelector(".category-name");
const inputName = document.getElementById("name");
const inputUrl = document.getElementById("url");

const closeButton = document.getElementById("close-form-button");
const addButton = document.getElementById("add-bookmark-button-form");

const bookmarksList = document.getElementById("bookmark-list-section");
const closeListButton = document.getElementById("close-list-button");
const deleteBookmarkButton = document.getElementById("delete-bookmark-button");

const getBookmarks = () => {
  const storedBookmarks = localStorage.getItem("bookmarks");

  if (!storedBookmarks) {
    return [];
  }

  try {
    const bookmarks = JSON.parse(storedBookmarks);
    if (!Array.isArray(bookmarks)) {
      return [];
    }

    const isValidBookmark = (bookmark) =>
      bookmark &&
      typeof bookmark === "object" &&
      typeof bookmark.name === "string" &&
      typeof bookmark.category === "string" &&
      typeof bookmark.url === "string";

    return bookmarks.every(isValidBookmark) ? bookmarks : [];
  } catch {
    return [];
  }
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
});

addBookmarkButtonForm.addEventListener("click", () => {
  const categorySelection =
    categorySelect.options[categorySelect.selectedIndex].text;
  categoryName.innerText = categorySelection;
  displayOrCloseForm();
  /* or you use 
   let categorySelection = categorySelect.value;
  categoryName.innerText = categorySelection;
 
*/

  const getData = getBookmarks();
  const bookMarksObj = {
    name: inputName.value,
    category: categorySelect.value,
    url: inputUrl.value,
  };

  const dataIndex = getData.findIndex((item) => {
    return (
      item.name === bookMarksObj.name && item.category === bookMarksObj.category
    );
  });
  if (dataIndex === -1) {
    getData.push(bookMarksObj);
  }
  localStorage.setItem("bookmarks", JSON.stringify(getData));

  console.log(localStorage.getItem("bookmarks"));
  console.log(getData);
  // localStorage.removeItem("bookmarks");
  inputName.value = "";
  inputUrl.value = "";
});

closeButton.addEventListener("click", () => {
  displayOrCloseForm();
});

const displayOrHideCategory = () => {
  bookmarksList.classList.toggle("hidden");
  mainSection.classList.toggle("hidden");
};

viewButton.addEventListener("click", () => {
  displayOrHideCategory();
});
