import Link from "next/link";
import DeskIllustration from "./illustrations/DeskIllustration";
import DrawingIllustration from "./illustrations/DrawingIllustration";
import SchoolIllustration from "./illustrations/SchoolIllustration";
import WritingIllustration from "./illustrations/WritingIllustration";
import styles from "./illustrations/ActivityIllustrations.module.css";
import { matchesStationeryActivity, stationeryActivities } from "@/lib/stationery-activities";

const activityIllustrations = {
  writing: WritingIllustration,
  drawing: DrawingIllustration,
  school: SchoolIllustration,
  desk: DeskIllustration,
};

export default function ShopByActivity({
  products,
}: {
  products: Parameters<typeof matchesStationeryActivity>[0][];
}) {
  const activities = stationeryActivities.filter((activity) =>
    products.some((product) => matchesStationeryActivity(product, activity)),
  );

  if (!activities.length) return null;

  return (
  <section
  aria-labelledby="shop-by-activity"
  className="
    mx-auto
    flex
    min-h-svh
    max-w-6xl
    flex-col
    justify-center
    px-4
    py-16
    text-center
    text-[var(--ink)]
    sm:px-6
  "
>
      <h2 id="shop-by-activity" className="font-serif text-3xl leading-tight text-balance sm:text-4xl">
        What are you making today?
      </h2>
      <div className="mt-5 flex flex-wrap justify-center gap-y-7 sm:mt-8 sm:gap-y-10">
        {activities.map(({ id, title, detail }) => {
          const Illustration = activityIllustrations[id];
          return (
            <Link
              key={id}
              href={{ pathname: "/shop", query: { activity: id } }}
              className={`${styles.activityLink} group flex min-w-0 basis-1/2 flex-col items-center rounded-sm px-1 pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--pink-dark)] sm:px-4 lg:basis-1/4`}
            >
              <Illustration />
              <span className="font-serif text-lg leading-tight text-balance group-hover:underline group-focus-visible:underline sm:text-2xl">
                {title}
              </span>
              <span className="mt-1.5 max-w-[22ch] text-sm leading-snug text-balance text-[#6e5143]">
                {detail}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
