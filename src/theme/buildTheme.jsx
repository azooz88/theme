import lightTheme from "./light";
import darkTheme from "./dark";

const buildTheme = (mode, direction, brand) => {
  const themeFactory = mode === "dark" ? darkTheme : lightTheme;

  return themeFactory({
    direction,
    brand,
  });
};

export default buildTheme;
