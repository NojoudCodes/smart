import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { FaChevronLeft, FaStar } from "react-icons/fa6";
import Card from "../../components/ui/Card";
import Chip from "../../components/ui/Chip";
import Stars from "../../components/ui/Stars";
import { EmptyState } from "../../components/ui/States";
import { getPlace, getReviews, CATEGORY_LABEL } from "./data";
import PlaceOverview from "./PlaceOverview";

const PAGE = 6;

const SORTS = [
  { key: "all", label: "الكل" },
  { key: "top", label: "الأعلى تقييمًا" },
  { key: "low", label: "الأقل تقييمًا" },
];

export default function Place() {
  const { id } = useParams();
  const navigate = useNavigate();
  const place = getPlace(id);

  const [sort, setSort] = useState("all");
  const [visible, setVisible] = useState(PAGE);

  const all = useMemo(
    () => getReviews(id).map((r, i) => ({ ...r, _id: i })),
    [id],
  );

  const list = useMemo(() => {
    if (sort === "all") return all;

    return [...all].sort((a, b) =>
      sort === "top" ? b.rating - a.rating : a.rating - b.rating,
    );
  }, [all, sort]);

  if (!place) {
    return <EmptyState title="المكان غير موجود" />;
  }

  return (
    <div dir="rtl" className="min-h-screen bg-bg font-sans text-mute">
      <div className="mx-auto max-w-5xl px-4 pb-12 pt-4 md:px-8 md:pt-8">
        {/* زر الرجوع */}
        <div className="mb-5 flex justify-end">
          <button
            onClick={() => navigate(-1)}
            aria-label="رجوع"
            className="grid size-11 place-items-center rounded-full bg-brand-light text-white dark:bg-card"
          >
            <FaChevronLeft />
          </button>
        </div>

        {/* عنوان المكان */}
        <header className="mb-5">
          <h1 className="text-2xl font-bold text-ink md:text-4xl">
            {place.name}
          </h1>

          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm md:text-base">
            <FaStar className="text-star" aria-hidden />
            <span>{place.rating}</span>
            <span>{CATEGORY_LABEL[place.category] ?? place.category}</span>
            <span aria-hidden>•</span>
            <span>{place.city}</span>
            <span aria-hidden>•</span>
            <span>{place.reviews} مراجعة</span>
          </p>
        </header>

        {/* كارد تفاصيل المكان */}
        <PlaceOverview place={place} />

        {/* آراء الناس */}
        <section className="mt-6">
          <h2 className="text-lg font-bold text-ink md:text-xl">آراء الناس</h2>

          {all.length === 0 ? (
            <EmptyState className="mt-4" title="لا توجد آراء لهذا المكان بعد" />
          ) : (
            <>
              {/* الترتيب + العدد */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {SORTS.map((s) => (
                  <Chip
                    key={s.key}
                    active={sort === s.key}
                    onClick={() => {
                      setSort(s.key);
                      setVisible(PAGE);
                    }}
                  >
                    {s.label}
                  </Chip>
                ))}

                <p className="ms-auto text-sm text-mute">{list.length} رأي</p>
              </div>

              {/* كروت التعليقات */}
              <div className="mt-4 grid gap-3 md:grid-cols-2 md:gap-5">
                {list.slice(0, visible).map((r) => (
                  <Card
                    as="article"
                    padded={false}
                    className="p-4 md:p-6"
                    key={r._id}
                  >
                    <header className="flex items-center justify-between gap-3">
                      <Stars value={r.rating} />
                      <span className="text-xs text-mute md:text-sm">
                        {r.date}
                      </span>
                    </header>

                    <p className="mt-3 text-sm leading-7 text-mute md:text-base">
                      {r.text}
                    </p>
                  </Card>
                ))}
              </div>

              {/* عرض المزيد */}
              {visible < list.length && (
                <button
                  onClick={() => setVisible((v) => v + PAGE)}
                  className="mx-auto mt-6 block rounded-xl bg-brand px-8 py-3 font-bold text-white transition-colors hover:bg-brand-dark"
                >
                  عرض المزيد
                </button>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
