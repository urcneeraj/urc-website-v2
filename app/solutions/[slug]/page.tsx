import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Action } from "../../components/Brand";
import { Closing } from "../../components/Footer";
import { getSolution, SOLUTIONS } from "../../lib/solutions";

export function generateStaticParams() {
  return SOLUTIONS.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return { title: "Solutions | URC Robotics" };
  return {
    title: `Robots for ${solution.label}`,
    description: solution.description,
    alternates: { canonical: "/solutions/" + slug },
  };
}

export default async function SolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  return (
    <main id="main">
      <section className="shell block tech solution">
        <div>
          <Link className="kicker" href="/#industries">
            All industries
          </Link>
          <h1>{solution.label}</h1>
          <p>{solution.description}</p>
          <ul>
            {solution.useCases.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <div className="actions">
            <Action href="/x40" variant="ink">
              Explore X40
            </Action>
            {slug === "hospitality" && (
              <Action href="/serving" variant="text">
                Serving robot
              </Action>
            )}
          </div>
        </div>
        <div className="techImage">
          <Image
            src={solution.imageSrc!}
            fill
            alt={solution.imageAlt}
            preload
          />
        </div>
      </section>
      <Closing />
    </main>
  );
}
