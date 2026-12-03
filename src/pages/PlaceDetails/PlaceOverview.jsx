import Card from "../../components/ui/Card";
import { CATEGORY_LABEL } from "./data";

export default function PlaceOverview({ place }) {
  const details = [
    {
      label: "التصنيف",
      value: CATEGORY_LABEL[place.category] ?? place.category,
    },
    { label: "المدينة", value: place.city },
    { label: "التقييم", value: place.rating },
    { label: "عدد التقييمات", value: place.reviews },
  ];

  return (
    <Card>
      {/* تفاصيل المكان */}
      <h2 className="mb-4 text-lg font-bold text-ink">معلومات المكان</h2>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {details.map((item) => (
          <div key={item.label} className="rounded-xl bg-bg p-4">
            <p className="mb-2 text-sm text-mute">{item.label}</p>
            <p className="font-bold text-ink">{item.value}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
