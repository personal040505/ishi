// To change a photo: overwrite public/photos/photoN.jpg (keep the same name), or edit the paths here.
const base = import.meta.env.BASE_URL
export const photos = [
  { src: `${base}photos/photo1.jpg`, caption: 'My favourite travel partner 🛵', rot: -4, pos: '40% 30%' },
  { src: `${base}photos/photo2.jpg`, caption: 'Anywhere is beautiful with you 🌷', rot: 3, pos: '50% 60%' },
  { src: `${base}photos/photo3.jpg`, caption: 'My favourite face to look at 🥹', rot: -2, pos: '50% 25%' },
  { src: `${base}photos/photo4.jpg`, caption: 'My favourite kind of peace ❤️', rot: 4, pos: '50% 30%' },
]
