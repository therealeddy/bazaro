import bear from './bear.svg';
import cat from './cat.svg';
import dog from './dog.svg';
import fox from './fox.svg';
import frog from './frog.svg';
import koala from './koala.svg';
import owl from './owl.svg';
import panda from './panda.svg';
import penguin from './penguin.svg';
import pig from './pig.svg';
import rabbit from './rabbit.svg';

export const avatars = {
  panda,
  cat,
  dog,
  fox,
  bear,
  rabbit,
  owl,
  frog,
  koala,
  penguin,
  pig,
};

export type AvatarId = keyof typeof avatars;

export const avatarIds = Object.keys(avatars) as AvatarId[];
