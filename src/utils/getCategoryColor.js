export const getCategoryColor = (category) => {
  switch (category) {
    case "Tech":
      return "blue";

    case "Travel":
      return "green";

    case "Lifestyle":
      return "violet";

    default:
      return "gray";
  }
};