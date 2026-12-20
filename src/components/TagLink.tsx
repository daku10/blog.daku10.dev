import { clsx } from "clsx";

import { TagLabel, type Tag } from "@/lib/const";

import { Link } from "./Link";

import styles from "./TagLink.module.css";

type Props = {
  tag: Tag;
  postCount?: number;
  variant?: "primary" | "secondary";
};

export const TagLink = ({ tag, postCount, variant = "secondary" }: Props) => {
  return (
    <Link
      className={clsx(
        styles["link"],
        variant === "primary" && styles["primary"],
      )}
      href={`/tags/${tag}`}
    >{`# ${TagLabel[tag]}${postCount ? ` ${postCount.toString()}` : ""}`}</Link>
  );
};
