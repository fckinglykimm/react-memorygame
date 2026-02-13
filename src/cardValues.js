import picture1 from './assets/picture1.png';
import picture2 from './assets/picture2.png';
import picture3 from './assets/picture3.png';
import picture4 from './assets/picture4.png';
import picture5 from './assets/picture5.png';
import picture6 from './assets/picture6.png';
import picture7 from './assets/picture7.png';
import picture8 from './assets/picture8.png';

const unshuffledCards = [
  picture1,
  picture2,
  picture3,
  picture4,
  picture5,
  picture6,
  picture7,
  picture8,
  picture1,
  picture2,
  picture3,
  picture4,
  picture5,
  picture6,
  picture7,
  picture8,
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const cardValues = shuffleArray(unshuffledCards);