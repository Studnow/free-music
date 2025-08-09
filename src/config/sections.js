// config/sections.js
import baseSection from "./base/baseSection.js";
import heading from "../data/components/heading.js";
import style from "./defaultStyles/sectionStyle.js";

// components
// import sectionTitle from "../data/components/sectionTitle.js";
import { card } from "../data/components/card.js";
import button from "../data/components/button.js";
import list from "../data/components/list.js";
import form from "../data/components/dynForm.js";
import slider from "../data/components/slider.js";
import picture from "../data/components/picture.js";

// console.log(slider)

export const sectionsMap = {
  hero: {
    ...baseSection,
    template: "hero",
    fullWidth: false,
    overlay: true,
    style: {
      ...style,
      sectionClass: "hero min-h-[90vh] bg-hero",
      sectionFullWidthClass: "hero-content",
      sectionContentClass: "hero-content container",
    },
    colClass: "w-1/2",
    components: [
      [
        {
          ...heading,
          title: "Секция Hero",
          description: "Это секция Hero, которая может содержать заголовок, описание и изображение.",
          titleLevel: "1",
          titleClass: "text-h1-clamp mb-4",
          container: true,
          caption: false,
        },
        button,
        { ...button, text: "Подробнее", class: "btn btn-primary", modal: "onclick='my_modal_1.showModal()'" },
      ],

      [{ ...picture }],
    ],
  },

  cards: {
    ...baseSection,
    template: "cards",
    fullWidth: false,
    style,
    heading: {
      ...heading,
      caption: false,
    },
    colClass: "col-span-4 flex flex-wrap gap-4",
    components: [Array(3).fill(card), Array(3).fill(card), Array(3).fill(card)], // вместо вручную card,card,...
  },

  slider: {
    ...baseSection,
    template: "slider",
    fullWidth: true,
    style: {
      ...style,
      sectionClass: "slider",
      sectionContentClass: "slider-content container",
    },
    heading: {
      ...heading,
      title: "Секция слайдера",
      container: false,
      caption: false,
      captionClass: "text-caption text-primary mb-4",
    },
    components: [slider],
  },

  test: {
    ...baseSection,
    template: "test",
    heading: {
      ...heading,
      title: "Секция test",
      container: false,
    },
    components: [list],
  },

  form: {
    ...baseSection,
    template: "form",
    style,
    heading: {
      ...heading,
      title: "Секция формы",
      container: false,
    },
    components: [form],
  },

  // Если тебе нужен «дефолтный» section без настроек:
  baseSection,
};
