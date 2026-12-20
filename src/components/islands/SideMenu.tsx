import { useSignal, useSignalEffect } from "@preact/signals";
import { useSignalRef } from "@preact/signals/utils";

import { Icon } from "@/components/Icon";
import { ariaCurrent } from "@/lib/util";

import styles from "./SideMenu.module.css";

type Props = {
  pathname: string;
};

const focusableSelector = [
  "a[href]",
  "button:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

export const SideMenu = ({ pathname }: Props) => {
  const open = useSignal(false);
  const buttonRef = useSignalRef<HTMLButtonElement | null>(null);
  const panelRef = useSignalRef<HTMLDivElement | null>(null);
  const titleId = "side-menu-title";

  useSignalEffect(() => {
    if (!open.value) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;

    const handleKeyDown = (event: KeyboardEvent) => {
      const triggerButton = buttonRef.current;

      if (event.key === "Escape") {
        event.preventDefault();
        open.value = false;
        triggerButton?.focus();
        return;
      }

      if (event.key !== "Tab" || !panel) {
        return;
      }

      const currentFocusable = [
        ...panel.querySelectorAll<HTMLElement>(focusableSelector),
      ].filter((element) => {
        return !element.hasAttribute("disabled");
      });

      if (currentFocusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }

      const first = currentFocusable[0];
      const last = currentFocusable[currentFocusable.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && activeElement === triggerButton) {
        event.preventDefault();
        open.value = false;
        return;
      }

      if (event.shiftKey && activeElement === first) {
        event.preventDefault();
        triggerButton?.focus();
        return;
      }

      if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        open.value = false;
        triggerButton?.focus();
        return;
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  });

  const closeMenu = () => {
    open.value = false;
  };

  return (
    <>
      <button
        ref={buttonRef}
        aria-controls={titleId}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={styles["toggle"]}
        onClick={() => {
          open.value = !open.value;
        }}
        type="button"
      >
        <Icon
          className={styles["toggle-icon"]}
          type={open.value ? "cancel" : "menu"}
        />
        <span className="sr-only">Menu</span>
      </button>

      {open.value && (
        <>
          <button
            aria-hidden="true"
            className={styles["backdrop"]}
            onClick={() => {
              open.value = false;
            }}
            tabIndex={-1}
            type="button"
          />
          <div
            ref={panelRef}
            aria-labelledby={titleId}
            aria-modal="true"
            className={styles["panel"]}
            role="dialog"
            tabIndex={-1}
          >
            <h2 id={titleId} className="sr-only">
              Navigation menu
            </h2>
            <div className={styles["content"]}>
              <nav>
                <ul className={styles["links"]}>
                  <li>
                    <a
                      aria-current={ariaCurrent(pathname, "/tags")}
                      className={styles["link"]}
                      href="/tags"
                      onClick={closeMenu}
                    >
                      Tags
                    </a>
                  </li>
                  <li>
                    <a
                      aria-current={ariaCurrent(pathname, "/about")}
                      className={styles["link"]}
                      href="/about"
                      onClick={closeMenu}
                    >
                      About
                    </a>
                  </li>
                </ul>
              </nav>
              <div>
                <hr className={styles["divider"]} />
                <div className={styles["services"]}>
                  <a href="/feed.xml" rel="noopener" target="_blank">
                    <span className={styles["service"]}>
                      <Icon className={styles["service-icon"]} type="rss" />
                    </span>
                    <span className="sr-only">RSS</span>
                  </a>
                  <a
                    href="https://github.com/daku10/blog.daku10.dev"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span className={styles["service"]}>
                      <Icon className={styles["service-icon"]} type="github" />
                    </span>
                    <span className="sr-only">GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};
