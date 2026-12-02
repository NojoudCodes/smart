export default function Card({
  as: Tag = "section",
  padded = true,
  className = "",
  children,
  ...props
}) {
  return (
    <Tag
      className={`rounded-2xl bg-card md:rounded-3xl ${
        padded ? "p-4 md:p-7" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
