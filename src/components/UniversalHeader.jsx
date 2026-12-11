export const UniversalHeader = ({ data }) => {
  return (
    <div className="mb-8 mt-5 flex w-full flex-col gap-5">
      <h1 className="font-inter text-4xl font-bold text-main md:text-5xl">
        {data.title}
      </h1>
      <p className="w-full max-w-3xl font-inter text-lg font-medium text-muted">
        {data.description}
      </p>
    </div>
  );
};
