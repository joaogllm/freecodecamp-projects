const mainSection = document.getElementById("main-section");
const formSection = document.getElementById("form-section");
const bookmarkAddBtn = document.getElementById("add-bookmark-button");
const categoryDP = document.getElementById("category-dropdown");
const categoryName = document.querySelector(".category-name");
const closeBtn = document.getElementById("close-form-button");
const inputName = document.getElementById("name");
const inputUrl = document.getElementById("url");
const bookmarkAddFormBtn = document.getElementById("add-bookmark-button-form");
const viewCategoryBtn = document.getElementById("view-category-button");
const bookmarkListSection = document.getElementById("bookmark-list-section");
const categoryListName = bookmarkListSection.querySelector(".category-name");
const categoryList = document.getElementById("category-list");
const closeListBtn = document.getElementById("close-list-button");

const getBookmarks = () => {
  try {
    const bookmarks = JSON.parse(localStorage.getItem("bookmarks"));
    if (!Array.isArray(bookmarks)) {
      return [];
    }
    if (
      !bookmarks.every(
        (bookmark) =>
          typeof bookmark === "object" &&
          bookmark !== null &&
          "name" in bookmark &&
          "category" in bookmark &&
          "url" in bookmark,
      )
    ) {
      return [];
    }
    return bookmarks;
  } catch (error) {
    return [];
  }
};

const displayOrCloseForm = () => {
  mainSection.classList.toggle("hidden");
  formSection.classList.toggle("hidden");
};

bookmarkAddBtn.addEventListener("click", () => {
  const selectedValue = categoryDP.value;
  categoryName.innerText = selectedValue;
  displayOrCloseForm();
});

closeBtn.addEventListener("click", displayOrCloseForm);
bookmarkAddFormBtn.addEventListener("click", () => {
  const selectedValue = categoryDP.value;
  const name = inputName.value;
  const url = inputUrl.value;
  const bookmarks = getBookmarks();
  const bookmark = {
    name: name,
    category: selectedValue,
    url: url,
  };
  bookmarks.push(bookmark);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  inputName.value = "";
  inputUrl.value = "";
  displayOrCloseForm();
});

const displayOrHideCategory = () => {
  mainSection.classList.toggle("hidden");
  bookmarkListSection.classList.toggle("hidden");
};

const renderBookmarks = () => {
  const selectedCategory = categoryDP.value;
  const categoryBookmarks = getBookmarks().filter(
    (bookmark) => bookmark.category === selectedCategory,
  );
  categoryList.innerHTML = "";

  if (!categoryBookmarks.length) {
    const message = document.createElement("p");
    message.textContent = "No Bookmarks Found";
    categoryList.append(message);
    return;
  }

  categoryBookmarks.forEach((bookmark) => {
    const wrapper = document.createElement("div");

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "bookmark";
    radio.value = bookmark.name;
    radio.id = bookmark.name;

    const label = document.createElement("label");
    label.htmlFor = bookmark.name;

    const link = document.createElement("a");
    link.href = bookmark.url;
    link.textContent = bookmark.name;

    label.append(link);
    wrapper.append(radio, label);
    categoryList.append(wrapper);
  });
};

viewCategoryBtn.addEventListener("click", () => {
  categoryListName.innerText = categoryDP.value;
  renderBookmarks();
  displayOrHideCategory();
});

closeListBtn.addEventListener("click", displayOrHideCategory);

document
  .getElementById("delete-bookmark-button")
  .addEventListener("click", () => {
    const selectedRadio = categoryList.querySelector(
      'input[name="bookmark"]:checked',
    );
    if (!selectedRadio) return;

    const bookmarks = getBookmarks();
    const index = bookmarks.findIndex(
      (bookmark) =>
        bookmark.name === selectedRadio.value &&
        bookmark.category === categoryDP.value,
    );
    if (index === -1) return;

    bookmarks.splice(index, 1);
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
    renderBookmarks();
  });
