export const SCENE_BACKGROUNDS = {
  main_menu: './assets/bg/main-menu.jpg',
  blank_screen: './assets/bg/blank-screen.png',
  perumahan: './assets/bg/perumahan.jpg',
  outer_house: './assets/bg/outer-house.jpg',
  report_positive: './assets/bg/daily-progress-completed.jpg',
  report_negative: './assets/bg/daily-progress-uncompleted.jpg',
  bad_ending: './assets/bg/bad-ending-scenario.jpg',
  good_ending: './assets/bg/good-ending-scenario.jpg',
  product_compost: './assets/bg/hands-with-soil.jpg',
  product_poultry_feed: './assets/bg/hands-with-poultry-feed.jpg',
  product_bottle_pot: './assets/bg/person-with-bottle-pot.jpg',
};

export const ROOMS = [
  {
    id: 'outer_house',
    name: 'Depan Rumah',
    image: './assets/bg/outer-house.jpg',
    slots: [
      { id: 'oh-driveway', top: 82, left: 10, sizePct: 7 },
      { id: 'oh-grass-left', top: 86, left: 26, sizePct: 7.5 },
      { id: 'oh-grass-mid', top: 87, left: 52, sizePct: 7.5 },
      { id: 'oh-steps', top: 84, left: 82, sizePct: 7 },
      { id: 'oh-porch', top: 76, left: 85, sizePct: 6.5 },
    ],
  },
  {
    id: 'living_room',
    name: 'Ruang Tamu',
    image: './assets/bg/living-room.jpg',
    slots: [
      { id: 'lr-table', top: 67, left: 48, sizePct: 7.5 },
      { id: 'lr-sofa-left', top: 61, left: 15, sizePct: 7.5 },
      { id: 'lr-sofa-mid', top: 58, left: 29, sizePct: 7 },
      { id: 'lr-tv-shelf', top: 63, left: 84, sizePct: 7 },
      { id: 'lr-floor-mid', top: 77, left: 60, sizePct: 8 },
      { id: 'lr-floor-right', top: 82, left: 75, sizePct: 8 },
    ],
  },
  {
    id: 'bedroom',
    name: 'Kamar Tidur',
    image: './assets/bg/bedroom.jpg',
    slots: [
      { id: 'br-nightstand', top: 69, left: 88, sizePct: 7 },
      { id: 'br-bed', top: 66, left: 45, sizePct: 7.5 },
      { id: 'br-cabinet', top: 55, left: 11, sizePct: 7.5 },
      { id: 'br-rug', top: 84, left: 29, sizePct: 8 },
      { id: 'br-floor', top: 86, left: 72, sizePct: 8 },
    ],
  },
  {
    id: 'kitchen',
    name: 'Dapur',
    image: './assets/bg/kitchen.jpg',
    slots: [
      { id: 'kt-table-front', top: 74, left: 37, sizePct: 8 },
      { id: 'kt-table-mid', top: 64, left: 30, sizePct: 7.5 },
      { id: 'kt-counter-mid', top: 52, left: 66, sizePct: 6.5 },
      { id: 'kt-counter-right', top: 53, left: 77, sizePct: 6.5 },
      { id: 'kt-floor', top: 81, left: 69, sizePct: 8 },
      { id: 'kt-sideboard', top: 56, left: 22, sizePct: 6.5 },
    ],
  },
  {
    id: 'bathroom',
    name: 'Kamar Mandi',
    image: './assets/bg/bathroom.jpg',
    slots: [
      { id: 'bt-vanity', top: 45, left: 23, sizePct: 7 },
      { id: 'bt-toilet-tank', top: 50, left: 40, sizePct: 6.5 },
      { id: 'bt-mat', top: 85, left: 22, sizePct: 7.5 },
      { id: 'bt-floor-mid', top: 82, left: 46, sizePct: 8 },
      { id: 'bt-shower-floor', top: 79, left: 65, sizePct: 7.5 },
    ],
  },
];

export const ROOMS_BY_ID = Object.fromEntries(
  ROOMS.map((room) => [room.id, room])
);
