export default {
  "hero": {
    "template": "hero",
    "fullWidth": true,
    "overlay": true,
    "style": {
      "sectionClass": "hero min-h-[90vh] bg-hero",
      "sectionContentClass": "",
      "sectionFooterClass": "",
      "sectionFullWidthClass": "hero-content"
    },
    "heading": {
      "container": false,
      "titleLevel": "1",
      "containerClass": "",
      "titleClass": "mb-12 text-h1-clamp",
      "descriptionClass": "mb-12 font-sans lg:text-2xl font-normal max-w-lg xl:max-w-3xl",
      "captionClass": "",
      "captionText": false
    },
    "components": [
      {
        "type": "button",
        "isLink": false,
        "modal": false,
        "textClass": "",
        "btnType": "button",
        "class": "btn-outline btn-primary",
        "icon": {
          "type": "icon",
          "class": "rotate-90",
          "w": "28",
          "h": "24"
        }
      },
      {
        "type": "button",
        "isLink": false,
        "modal": "onclick='my_modal_1.showModal()'",
        "textClass": "",
        "btnType": "button",
        "class": "btn btn-primary",
        "icon": {
          "type": "icon",
          "class": "rotate-90",
          "w": "28",
          "h": "24"
        }
      }
    ]
  },
  "cards": {
    "template": "cards",
    "fullWidth": false,
    "style": {
      "sectionClass": "flex flex-col items-center justify-center responsive-container",
      "sectionContentClass": "grid grid-cols-1 md:grid-cols-12 gap-6 place-items-center",
      "sectionFooterClass": ""
    },
    "heading": {
      "container": true,
      "titleLevel": "2",
      "containerClass": "",
      "titleClass": "mb-12 text-h2-clamp",
      "descriptionClass": "mb-12 font-sans lg:text-2xl font-normal max-w-lg xl:max-w-3xl",
      "captionClass": ""
    },
    "components": [
      {
        "type": "card",
        "cardClass": "col-span-3 bg-neutral",
        "cardFigureClass": "",
        "cardBodyClass": "card-body h-full",
        "cardPicture": true,
        "cardActions": true,
        "cardHeading": {
          "classTitle": "card-title text-h3-clamp font-extrabold",
          "classDesc": ""
        },
        "picture": {
          "type": "picture",
          "modern": true,
          "class": "w-full",
          "width": "300",
          "height": "200"
        },
        "button": {
          "type": "button",
          "isLink": false,
          "modal": false,
          "textClass": "",
          "btnType": "button",
          "class": "btn-outline btn-primary",
          "icon": {
            "type": "icon",
            "class": "rotate-90",
            "w": "28",
            "h": "24"
          }
        }
      }
    ]
  },
  "slider": {
    "template": "slider",
    "fullWidth": true,
    "style": {
      "sectionClass": "slider",
      "sectionContentClass": "slider-content container",
      "sectionFooterClass": ""
    },
    "heading": {
      "container": false,
      "titleLevel": "2",
      "containerClass": "",
      "titleClass": "mb-12 text-h2-clamp",
      "descriptionClass": "mb-12 font-sans lg:text-2xl font-normal max-w-lg xl:max-w-3xl",
      "captionClass": ""
    },
    "components": [
      {
        "type": "splide-slider",
        "fullWidth": true,
        "sliderParts": {
          "customControl": {
            "control": false,
            "controlClass": "",
            "controlIcon": "arrow",
            "iconClass": "text-base-100"
          },
          "icon": "play"
        },
        "slides": {
          "slideData": [
            {
              "type": "card",
              "cardClass": "col-span-3 bg-neutral",
              "cardFigureClass": "",
              "cardBodyClass": "card-body h-full",
              "cardPicture": true,
              "cardActions": true,
              "cardHeading": {
                "classTitle": "card-title text-h3-clamp font-extrabold",
                "classDesc": ""
              },
              "picture": {
                "type": "picture",
                "modern": true,
                "class": "w-full",
                "width": "300",
                "height": "200"
              },
              "button": {
                "type": "button",
                "isLink": false,
                "modal": false,
                "textClass": "",
                "btnType": "button",
                "class": "btn-outline btn-primary",
                "icon": {
                  "type": "icon",
                  "class": "rotate-90",
                  "w": "28",
                  "h": "24"
                }
              }
            }
          ]
        }
      },
      {
        "type": "button",
        "isLink": false,
        "modal": false,
        "textClass": "",
        "btnType": "button",
        "class": "btn-outline btn-primary",
        "icon": {
          "type": "icon",
          "class": "rotate-90",
          "w": "28",
          "h": "24"
        }
      },
      {
        "type": "list",
        "listType": "ul",
        "class": "w-full col-span-2 col-start-6 bg-neutral-200",
        "listClass": "list-none",
        "variant": "li",
        "list-items": [
          {
            "type": "button",
            "isLink": true,
            "modal": false,
            "textClass": "",
            "btnType": "button",
            "class": "link no-underline text-primary hover:underline",
            "icon": {
              "type": "icon",
              "class": "rotate-90",
              "w": "28",
              "h": "24"
            }
          }
        ]
      }
    ]
  },
  "test": {
    "template": "test",
    "fullWidth": false,
    "style": {
      "sectionClass": "flex flex-col items-center justify-center responsive-container",
      "sectionContentClass": "grid grid-cols-1 md:grid-cols-12 gap-6 place-items-center",
      "sectionFooterClass": ""
    },
    "heading": {
      "container": false,
      "titleLevel": "2",
      "containerClass": "",
      "titleClass": "mb-12 text-h2-clamp",
      "descriptionClass": "mb-12 font-sans lg:text-2xl font-normal max-w-lg xl:max-w-3xl",
      "captionClass": ""
    }
  },
  "form": {
    "template": "form",
    "fullWidth": false,
    "style": {
      "sectionClass": "flex flex-col items-center justify-center responsive-container",
      "sectionContentClass": "grid grid-cols-1 md:grid-cols-12 gap-6 place-items-center",
      "sectionFooterClass": ""
    },
    "heading": {
      "container": false,
      "titleLevel": "2",
      "containerClass": "",
      "titleClass": "mb-12 text-h2-clamp",
      "descriptionClass": "mb-12 font-sans lg:text-2xl font-normal max-w-lg xl:max-w-3xl",
      "captionClass": ""
    },
    "components": [
      {
        "type": "dForm",
        "action": "",
        "method": "",
        "formClass": "col-span-12 gap-4 flex flex-col md:flex-row lg:w-[55%] mb-4 flex-wrap",
        "controlClass": "",
        "fields": {
          "Email": false,
          "Name": true,
          "Phone": true,
          "button": true,
          "check": false,
          "radio": false,
          "select": false,
          "file": false,
          "range": false,
          "rating": false,
          "textField": true,
          "textArea": true,
          "toggle": true
        },
        "placeholder": {
          "phone": "Номер телефона"
        },
        "rating": {
          "type": "rating",
          "ratingName": "my_rating",
          "ratings": [
            {
              "class": "mask mask-star-2 bg-orange-400",
              "state": ""
            },
            {
              "class": "mask mask-star-2 bg-orange-400",
              "state": "checked"
            }
          ]
        },
        "button": {
          "type": "button",
          "isLink": false,
          "modal": false,
          "textClass": "",
          "btnType": "button",
          "class": "btn-outline btn-primary",
          "icon": {
            "type": "icon",
            "class": "rotate-90",
            "w": "28",
            "h": "24"
          }
        }
      }
    ]
  }
};
