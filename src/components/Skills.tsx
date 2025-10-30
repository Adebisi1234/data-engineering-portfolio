export default function Skills() {
  return (
    <section className="bg-darkBg2">
      <h2 className="mt-4 mb-10 text-2xl font-semibold leading-6 text-textGold">
        Skills & Technologies
      </h2>
      <div className="flex flex-col flex-wrap w-full gap-2 gap-y-4">
        <div className="card p-6">
          <h3 className="mt-2 text-2xl font-bold tracking-wide text-start">
            Data Engineering & Processing:
          </h3>
          <ul className="*:list-none flex gap-1 items-start justify-start *:mt-1 text-center p-0 m-0 mt-4 mx-auto flex-wrap">
            <li className="tag">dbt (Data Build Tool)</li>
            <li className="tag">Python (Pandas PySpark)</li>
            <li className="tag">SQL</li>
            <li className="tag">Data Modeling</li>
            <li className="tag">ETL/ELT Design</li>
            <li className="tag">Apache Airflow</li>
            <li className="tag">Amazon QuickSight</li>
            <li className="tag">Apache Spark</li>
          </ul>
        </div>
        <div className="card p-6">
          <h3 className="mt-2 text-2xl font-bold tracking-wide text-start">
            Cloud & Data Platforms
          </h3>
          <ul className="*:list-none flex gap-1 items-start justify-start *:mt-1 text-center p-0 m-0 mt-4 mx-auto flex-wrap">
            <li className="tag">AWS (S3 Glue Redshift Kinesis Lambda)</li>
            <li className="tag">GCP (BigQuery Dataflow)</li>
            <li className="tag">Azure (Data Factory)</li>
            <li className="tag">Snowflake</li>
            <li className="tag">Databricks</li>
          </ul>
        </div>

        <div className="card p-6">
          <h3 className="mt-2 text-2xl font-bold tracking-wide text-start">
            Databases & Other Tools
          </h3>
          <ul className="*:list-none flex gap-1 items-start justify-start *:mt-1 text-center p-0 m-0 mt-4 mx-auto flex-wrap">
            <li className="tag">MongoDB</li>
            <li className="tag">MySql</li>
            <li className="tag">PostgreSql</li>
            <li className="tag">Supabase</li>
            <li className="tag">Docker</li>
            <li className="tag">Amazon DynamoDB</li>
            <li className="tag">Redis</li>
            <li className="tag">Terraform</li>
            <li className="tag">Temporal</li>
            <li className="tag">Typesense | Algolia</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
