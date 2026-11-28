const POWERBI_URL =
  'https://app.powerbi.com/view?r=eyJrIjoiZTczZGU4NTItYjNkNy00MWQzLTk1NzYtMmIzODcxMTc3YzNlIiwidCI6IjUxNGZhYTE5LThjODQtNGNlZi04YWU5LTJiOWRiY2U5MzNjZCIsImMiOjl9'

export default function Dashboard() {
  return (
    <section className="py-24 px-15 min-h-screen" dir="rtl">
      <h1 className="font-bold text-3xl mb-5">لوحة التحليلات</h1>
      <iframe
        title="الارث3"
        width="600"
        height="373.5"
        src={POWERBI_URL}
        className="w-full h-[80vh] rounded-lg border-0"
        allowFullScreen
      />
    </section>
  )
}