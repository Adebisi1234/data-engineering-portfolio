import { Fragment } from "react/jsx-runtime";
import Hr from "./Hr";

const experiences = [
  {
    name: "Ticksevent",
    position: "Software Developer",
    date: "April 2024 - May 2024",

    points: [
      "Engineered the complete backend infrastructure on AWS, managing the entire data flow and processing for all application features.",
      "Developed and deployed an ML model to analyze user data and generate personalized event recommendations.",
      "Processed real-time payment data by integrating the Paystack API to handle all financial transactions.",
      "Managed event and user data in MongoDB, including generating unique QR code identifiers for tickets.",
    ],
    technologies: [
      "React",
      "NextJS",
      "Javascript",
      "Node",
      "Express",
      "MongoDB",
      "Resend",
      "React-Email",
      "Node-schedule",
      "Docker",
      "AWS",
    ],
    img: "ticks.jpg",
    url: "https://tickevents.com",
  },
  {
    name: "The Valley",
    position: "Software Developer",
    date: "Jun 2024 - Jan 2025",
    points: [
      "Implemented a high-performance, site-wide search feature using Typesense, responsible for indexing and retrieving content data efficiently.",
      "Developed user and company profile systems, managing structured user data and relationships in MySQL.",
      "Optimized application performance and data delivery, increasing loading speed by 90% through code-splitting",
      "Engineered an SEO-friendly blog, achieving a 100% Lighthouse audit score",
    ],
    technologies: [
      "React",
      "Nextjs",
      "Node",
      "AdonisJs",
      "MySql",
      "Typesense",
      "SendGrid",
      "TypeScript",
      "styled-components",
      "Tailwind",
      "Storybook",
      "CSS",
      "Sass",
      "Jest",
    ],
    img: "thevalley.jpg",
    url: "",
  },
];

const experiencesComp = experiences.map((experience, i) => {
  return (
    <Fragment key={i}>
      <div className="flex flex-col items-center justify-between w-full gap-5 my-10 lg:flex-row text-start">
        <div className="flex flex-wrap 2xl:w-[1450px] xl:w-[1300px] w-11/12 mx-auto md:pl-4 xl:pr-16 xl:pl-16">
          <div
            className={`w-full lg:my-12 my-6 lg:w-1/2 lg:mb-0 ${
              i % 2 !== 0 ? "lg:order-2" : ""
            }`}
          >
            <div className="w-11/12 mx-auto sm:w-4/5 md:w-3/4 lg:w-unset">
              <a
                target="_blank"
                href={experience.url}
                aria-label={`link to ${experience.name} main site`}
              >
                <h3 className="mt-6 text-4xl font-bold lg:text-5xl ">
                  {experience.name}
                </h3>
              </a>
              <div className="flex justify-between w-full my-4">
                <p>{experience.position}</p>
                <p>{experience.date}</p>
              </div>

              <ul className="mb-6 text-base font-semibold">
                {experience.points.map((point, i) => (
                  <li key={i} className="mb-3">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={`w-full mt-12 mb-12 lg:w-1/2 lg:mb-0`}>
            <div className="flex justify-between w-[600px] my-3 max-w-full"></div>
            <div
              className={`bg-darkBg2 h-fit max-h-[400px] w-[600px] max-w-full`}
            >
              <img
                src={experience.img}
                alt="Showcase screenshot"
                className="object-contain min-w-full size-full snap-center snap-mandatory snap-both"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
      <Hr />
    </Fragment>
  );
});

export default function Works() {
  return (
    <section className="bg-darkBg2">
      <h2 className="mt-4 mb-10 text-2xl font-semibold leading-6 text-textGoldLight">
        Work Experiences
      </h2>
      {experiencesComp}
    </section>
  );
}
