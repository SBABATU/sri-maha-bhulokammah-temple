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
          text-4xl
          md:text-5xl
          font-bold
          text-[#0B3D91]
        "
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className="
            mt-5
            text-lg
            text-gray-600
            max-w-3xl
            mx-auto
          "
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}