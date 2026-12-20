import { useSignal, useSignalEffect } from "@preact/signals";

import { Icon } from "@/components/Icon";

import styles from "./ThemeToggleButton.module.css";

type Theme = "light" | "dark" | "system";

const storageKey = "theme";
const menuId = "theme-toggle-menu";

const isValidTheme = (theme: string | null | undefined): theme is Theme => {
  return theme === "light" || theme === "dark" || theme === "system";
};

const resolveSystemTheme = () => {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const applyTheme = (theme: Theme) => {
  const resolved = theme === "system" ? resolveSystemTheme() : theme;
  document.documentElement.classList.toggle("dark", resolved === "dark");
};

const ThemeIconButton = () => {
  return (
    <button
      aria-haspopup="menu"
      className={styles["theme-menu-button"]}
      popoverTarget={menuId}
      type="button"
    >
      <Icon className={styles["light-icon"]} type="sun" />
      <Icon className={styles["dark-icon"]} type="moon" />
      <span className="sr-only">Toggle Theme</span>
    </button>
  );
};

type RadioItemProps = {
  current: Theme;
  onChange: (value: Theme) => void;
  value: Theme;
};

const RadioItem = ({ current, onChange, value }: RadioItemProps) => {
  const type = value === "light" ? "sun" : value === "dark" ? "moon" : "system";
  const label =
    value === "light" ? "Light" : value === "dark" ? "Dark" : "System";

  return (
    <button
      aria-checked={current === value}
      className={styles["item"]}
      onClick={() => {
        onChange(value);
      }}
      role="menuitemradio"
      type="button"
      popoverTarget={menuId}
      popoverTargetAction="hide"
    >
      <span className={styles["item-content"]}>
        {type === "sun" && <Icon className={styles["item-icon"]} type="sun" />}
        {type === "moon" && (
          <Icon className={styles["item-icon"]} type="moon" />
        )}
        {type === "system" && (
          <Icon className={styles["item-icon"]} type="sun-moon" />
        )}
        <span className={styles["item-label"]}>{label}</span>
        {current === value && (
          <span className={styles["item-check"]}>
            <Icon className={styles["item-check-icon"]} type="check" />
          </span>
        )}
      </span>
    </button>
  );
};

export const ThemeToggleButton = () => {
  const theme = useSignal<Theme>("system");

  useSignalEffect(() => {
    const savedTheme = localStorage.getItem(storageKey);
    const nextTheme = isValidTheme(savedTheme) ? savedTheme : "system";

    theme.value = nextTheme;
    applyTheme(nextTheme);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (theme.value === "system") {
        applyTheme("system");
      }
    };

    media.addEventListener("change", onChange);
    return () => {
      media.removeEventListener("change", onChange);
    };
  });

  const setTheme = (nextTheme: Theme) => {
    localStorage.setItem(storageKey, nextTheme);
    applyTheme(nextTheme);
    theme.value = nextTheme;
  };

  return (
    <div>
      <ThemeIconButton />
      <div
        id={menuId}
        className={styles["theme-menu"]}
        popover="auto"
        role="menu"
      >
        <div className={styles["items"]}>
          <RadioItem current={theme.value} onChange={setTheme} value="light" />
          <RadioItem current={theme.value} onChange={setTheme} value="dark" />
          <RadioItem current={theme.value} onChange={setTheme} value="system" />
        </div>
      </div>
    </div>
  );
};
