// تشغيل: node build-data.mjs  (يحتاج: npm i xlsx)
import XLSX from 'xlsx';
import fs from 'fs';

const wb = XLSX.readFile('LegacyTech_Data.xlsx');
const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);

const map = new Map();
const reviews = [];
for (const r of rows) {
  const key = `${r.Location}|${r.City}|${r.Category}`;
  if (!map.has(key)) {
    map.set(key, { id: map.size + 1, name: r.Location, city: r.City, category: r.Category, sum: 0, count: 0 });
  }
  const p = map.get(key);
  p.sum += Number(r.Rating);
  p.count += 1;
  reviews.push({ placeId: p.id, rating: Number(r.Rating), date: r.Date, text: r.Review_Text });
}

const places = [...map.values()]
  .map(p => ({ id: p.id, name: p.name, city: p.city, category: p.category,
               rating: Number((p.sum / p.count).toFixed(1)), reviews: p.count }))
  .sort((a, b) => b.reviews - a.reviews);

fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/places.json', JSON.stringify(places));
fs.writeFileSync('src/data/reviews.json', JSON.stringify(reviews));
console.log(`places: ${places.length}, reviews: ${reviews.length}`);
