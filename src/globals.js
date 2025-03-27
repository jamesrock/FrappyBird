export const SCALE = 8;

export const scale = (a) => {
  return a*SCALE;
};

export const deflate = (a) => {
  return a/SCALE;
};

export const getRandom = (min, max) => {
  return (Math.floor(Math.random()*((max-min)+1))+min);
};