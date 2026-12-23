import { clsx } from "clsx";

import type { PostSummary } from "@/lib/api";

import { Link } from "./Link";
import { TagLink } from "./TagLink";

import styles from "./PostSummaryList.module.css";

type Props = {
  postSummaries: PostSummary[];
  className?: string;
};

export const PostSummaryList = ({ postSummaries, className }: Props) => {
  return (
    <ul className={clsx(styles["list"], className)}>
      {postSummaries.map((postSummary) => (
        <li key={postSummary.slug}>
          <PostSummaryView postSummary={postSummary} />
        </li>
      ))}
    </ul>
  );
};

type PostSummaryViewProps = {
  postSummary: PostSummary;
};

const PostSummaryView = ({ postSummary }: PostSummaryViewProps) => {
  return (
    <article>
      <div>{postSummary.publishedAt}</div>
      <h2 className={styles["title"]}>
        <Link href={`/posts/${postSummary.slug}`}>{postSummary.title}</Link>
      </h2>
      <ul className={styles["tags"]}>
        {postSummary.tags.map((tag) => (
          <li key={tag}>
            <TagLink tag={tag} />
          </li>
        ))}
      </ul>
    </article>
  );
};
