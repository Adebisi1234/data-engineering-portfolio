export default function Headline() {
  return (
    <main
      id="home"
      className="flex flex-col items-center justify-center w-full pt-[80px] lg:pt-40 text-center bg-darkBg"
    >
      <p className="text-base font-bold text-pretty ">Hello, I'm</p>
      <p className="text-lg font-bold text-pretty">Tobiloba Isaiah Adebisi</p>
      <h1 className="mt-2 text-4xl font-bold tracking-wide lg:text-7xl text-textGold">
        Data Engineer
      </h1>
      <div className="flex items-center justify-center my-10 size-fit">
        <img
          src="me.jpg"
          alt="my image"
          className="rounded-full size-40 sm:size-52 lg:size-[200px]"
        />
      </div>
      <div className="flex flex-col flex-wrap text-sm font-semibold sm:text-base xl:text-lg">
        <p>
          I am an AWS Certified Data Engineer focused on architecting and
          building scalable, end-to-end data pipelines on the cloud. I
          specialize in transforming raw, complex data streams into structured,
          query-ready formats that power actionable business insights. My
          expertise lies in data modeling, ETL/ELT workflow orchestration, and
          data warehouse optimization. I am passionate about building robust,
          efficient, and cost-effective data solutions that serve as the
          reliable foundation for analytics and machine learning applications.
        </p>
      </div>
    </main>
  );
}
