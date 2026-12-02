import { useState, useMemo } from "react";
import PlaceCard from "../components/ui/PlaceCard";
import FilterButton from "../components/ui/FilterButton";
import { FiSearch, FiChevronRight, FiChevronLeft } from "react-icons/fi";
import { FaUtensils, FaCoffee, FaShoppingBag } from "react-icons/fa";
import placesData from "../data/places.json";

const CATEGORY_MAP = {
  مطاعم: { label: "مطعم", icon: FaUtensils },
  كافيهات: { label: "مقهى", icon: FaCoffee },
  مولات: { label: "مول", icon: FaShoppingBag },
};

const PAGE_SIZE = 12;

const toArabic = (n) => n.toLocaleString("ar-SA");

// Builds e.g. [1, '...', 4, 5, 6, '...', 12]
function getPageNumbers(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push("...");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("...");
  pages.push(total);

  return pages;
}

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const base =
    "min-w-10 h-10 px-3 rounded-full text-sm font-medium flex items-center justify-center transition-colors";

  return (
    <nav
      className="flex items-center justify-center gap-2 pt-4"
      aria-label="التنقل بين الصفحات"
    >
      {/* In RTL, "previous" sits on the right */}
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="الصفحة السابقة"
        className={`${base} bg-white text-gray-600 shadow-sm hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed`}
      >
        <FiChevronRight className="w-5 h-5" />
      </button>

      {getPageNumbers(page, totalPages).map((n, i) =>
        n === "..." ? (
          <span key={`dots-${i}`} className="text-gray-400 px-1">
            …
          </span>
        ) : (
          <button
            key={n}
            onClick={() => onChange(n)}
            aria-current={n === page ? "page" : undefined}
            className={`${base} ${
              n === page
                ? "bg-[#6B5AED] text-white shadow-sm"
                : "bg-white text-gray-600 shadow-sm hover:bg-gray-50"
            }`}
          >
            {toArabic(n)}
          </button>
        ),
      )}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="الصفحة التالية"
        className={`${base} bg-white text-gray-600 shadow-sm hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed`}
      >
        <FiChevronLeft className="w-5 h-5" />
      </button>
    </nav>
  );
}

export default function Search() {
  const [activeFilter, setActiveFilter] = useState("type");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filteredPlaces = useMemo(() => {
    const q = query.trim();
    let list = placesData.filter(
      (p) =>
        !q ||
        p.name.includes(q) ||
        p.city.includes(q) ||
        CATEGORY_MAP[p.category]?.label.includes(q),
    );

    if (activeFilter === "rating") {
      list = [...list].sort(
        (a, b) => b.rating - a.rating || b.reviews - a.reviews,
      );
    }
    return list;
  }, [query, activeFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredPlaces.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const places = useMemo(
    () =>
      filteredPlaces.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE,
      ),
    [filteredPlaces, currentPage],
  );

  const handleQueryChange = (e) => {
    setQuery(e.target.value);
    setPage(1);
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setPage(1);
  };

  const handlePageChange = (n) => {
    setPage(n);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div dir="rtl" className="min-h-screen px-4 py-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="relative">
          <input
            type="text"
            placeholder="ابحث باسم المكان أو المدينة أو النوع"
            value={query}
            onChange={handleQueryChange}
            className="w-full bg-white text-gray-800 placeholder-gray-400 text-base rounded-full py-4 pr-6 pl-12 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#6B5AED]/50 transition-all text-right"
          />
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <FiSearch className="w-5 h-5" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <FilterButton
            label="نوع النشاط"
            active={activeFilter === "type"}
            onClick={() => handleFilterChange("type")}
          />
          <FilterButton
            label="المنطقة"
            active={activeFilter === "region"}
            onClick={() => handleFilterChange("region")}
          />
          <FilterButton
            label="الأعلى تقييماً"
            active={activeFilter === "rating"}
            onClick={() => handleFilterChange("rating")}
          />
        </div>

        <div className="pt-2 flex items-baseline justify-between">
          <h2 className="text-xl font-bold text-[#1F1B4E]">أماكن مقترحة</h2>
          <span className="text-sm text-gray-500">
            {toArabic(filteredPlaces.length)} نتيجة
          </span>
        </div>

        {places.length === 0 ? (
          <p className="text-center text-gray-500 py-12">
            لا توجد نتائج مطابقة لبحثك
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {places.map((p) => (
              <PlaceCard
                key={p.id}
                id={p.id}
                name={p.name}
                category={CATEGORY_MAP[p.category]?.label ?? p.category}
                location={p.city}
                rating={toArabic(p.rating)}
                reviews={`${toArabic(p.reviews)} مراجعة`}
                icon={CATEGORY_MAP[p.category]?.icon ?? FaUtensils}
              />
            ))}
          </div>
        )}

        <Pagination
          page={currentPage}
          totalPages={totalPages}
          onChange={handlePageChange}
        />
      </div>
    </div>
  );
}
