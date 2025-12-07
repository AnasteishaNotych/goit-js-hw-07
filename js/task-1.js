const categories = document.querySelectorAll(".item");
console.log(`Number of categories: ${categories.length}`);
categories.forEach((categorie) => {
  const categorieHeading = categorie.querySelector("h2");
  console.log(`Category: ${categorieHeading.textContent}`);
  const categorieNumberEl = categorie.querySelectorAll("li").length;
  console.log(`Elements ${categorieNumberEl}`);
});
