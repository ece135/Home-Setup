
const getDaysUntilMoveIn = (moveInDate: string | Date) => {
const today = new Date();
const moveIn = new Date(moveInDate);

  today.setHours(0, 0, 0, 0);
  moveIn.setHours(0, 0, 0, 0);

  const difference = moveIn.getTime() - today.getTime();

  return Math.ceil(difference / (1000 * 60 * 60 * 24));
};

export default getDaysUntilMoveIn;
