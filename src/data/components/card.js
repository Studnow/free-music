import button from "./button.js"
import picture from "./picture.js"

export const card = {
  type: "card",
  cardClass: "bg-base-100",
  cardFigureClass: "",
  cardBodyClass: "card-body h-full",
  cardPicture: true,
  cardActions: true,
  cardHeading: {
    title: "Карточка",
    description: "Это карточка, которая может содержать заголовок, описание и изображение.",
    classTitle: "card-title text-h3-clamp font-extrabold",
    classDesc: "",
  },
  picture: {
    ...picture,
    class: "w-full",
    name: "waterfall",
    ext: "png",
    width: "300",
    height: "200",
  },
  button
};