import React from "react";
import {
  Heart,
  CloudSunny,
  Airplane,
//   Bike,
  Cup,
} from "iconsax-react-nativejs";

export const FAVORITES_CARDS = [
  {
    id: "All",
    title: "Todo",
    Subtitle:"Guardado 10",
    icon: <Heart size={70} color="#3BB2FD" variant="Outline" />,
  },
  {
    id: "Places",
    title: "Lugares",
    Subtitle:"Guardado 1",
    icon: <CloudSunny size={70} color="#3BB2FD" variant="Outline" />,
  },
  {
    id: "balloon",
    title: "Eventos",
    Subtitle:"Guardado 2",
    icon: <Airplane size={70} color="#3BB2FD" variant="Outline" />,
  },
//   {
//     id: "cycling",
//     title: "Ciclismo",
//     icon: <Bike size={56} color="#10B981" variant="Bold" />,
//   },
  {
    id: "food",
    title: "Comida",
    Subtitle:"Guardado0 4",
    icon: <Cup size={70} color="#3BB2FD" variant="Outline" />,
  },
];
