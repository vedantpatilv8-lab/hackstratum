export const calculateLevel = (xp) => {
  return Math.floor(xp / 500) + 1;
};

export const updateStreak = (user) => {
  const now = new Date();
  const last = user.lastActiveDate;

  if (!last) {
    user.streak = 1;
  } else {
    const diffDays = Math.floor((now - last) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      user.streak += 1;
    } else if (diffDays > 1) {
      user.streak = 1;
    }
  }
  user.lastActiveDate = now;
};