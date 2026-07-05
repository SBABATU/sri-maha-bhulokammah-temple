type Props = {
  title: string;
  subtitle?: string;
};

export default function SectionTitle({
  title,
  subtitle,
}: Props) {
  return (
    <div className="text-center mb-16">

      <h2
        className="
        text-5xl
        font-bold
        text-[var(--primary)]
        "
      >
        {title}
      </h2>

      {subtitle && (

        <p
          className="
          mt-6
          max-w-3xl
          mx-auto
          text-gray-600
          "
        >
          {subtitle}
        </p>

      )}

    </div>
  );
}