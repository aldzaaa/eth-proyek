import Image from "next/image";
import { notFound } from "next/navigation";
import { portal } from "@/lib/portal";
import { Action } from "../../shared";
export const dynamic = "force-dynamic";
export default async function Read({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = Number((await params).id),
    p = (await portal()).find((x) => x.id === id);
  if (!p) notFound();
  return (
    <article className="editorial wrap sub">
      <small>
        {p.kind} / {p.label}
      </small>
      <h1>{p.title}</h1>
      {p.image && (
        <Image
          className="wide"
          unoptimized
          src={p.image}
          alt={p.title}
          width={960}
          height={640}
        />
      )}
      <p>{p.body}</p>
      {p.link && <Action to={p.link}>Selengkapnya</Action>}{" "}
      <Action to="/">Beranda</Action>
    </article>
  );
}
