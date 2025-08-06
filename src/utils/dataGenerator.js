import { faker } from "@faker-js/faker";

export const getCountFromFraction = (fractionalValue) => {
  const integerPart = Math.floor(fractionalValue);
  const fractionalPart = fractionalValue - integerPart;
  const additionalItem = Math.random() < fractionalPart ? 1 : 0;
  return integerPart + additionalItem;
};

export const generateBook = (index, language, likes, reviews) => {
  faker.locale = language;
  const authorsCount = faker.number.int({ min: 1, max: 2 });

  const reviewCount = getCountFromFraction(reviews);
  const generatedReviews = Array.from({ length: reviewCount }, () => ({
    author: faker.person.fullName(),
    company: faker.company.name(),
    text: faker.lorem.sentences(faker.number.int({ min: 2, max: 4 })),
  }));

  // Updated book title generation
  const bookTitle = () => {
    const type = faker.helpers.arrayElement(["lorem", "person", "commerce"]);
    let generatedString;
    switch (type) {
      case "lorem":
        generatedString = faker.lorem.words(
          faker.number.int({ min: 2, max: 6 })
        );
        break;
      case "person":
        generatedString = `${faker.person.firstName()}'s ${faker.animal.type()}`;
        break;
      case "commerce":
        generatedString = faker.commerce.productName();
        break;
      default:
        generatedString = faker.lorem.words(
          faker.number.int({ min: 2, max: 4 })
        );
        break;
    }

    // Capitalize the first letter of each word
    return generatedString
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  };

  return {
    id: faker.string.uuid(),
    index: index,
    isbn: faker.commerce.isbn(),
    title: bookTitle(),
    authors: Array.from({ length: authorsCount }, () =>
      faker.person.fullName()
    ).join(", "),
    publisher: faker.company.name(),
    cover: faker.image.url({ width: 640, height: 480 }),
    likes: getCountFromFraction(likes),
    reviews: generatedReviews,
    genre: faker.commerce.department(),
    publicationYear: faker.number.int({
      min: 1950,
      max: new Date().getFullYear(),
    }),
  };
};
