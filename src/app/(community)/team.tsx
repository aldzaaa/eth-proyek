"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  X,
} from "lucide-react";
import { useEffect, useState, useRef } from "react";
import {
  divisions,
  period,
  roster,
  matchesMember,
  coverSlots,
} from "@/content/team";
import type { Post } from "@/content/portal";
import { Collection } from "./interactions";
import { Cards } from "./shared";
import "./team.css";

const number = (n: number) => String(n).padStart(2, "0");
const headlines = ["Badan Pengurus Harian", "Network Layer", "Creative", "DNS"];

function Emblem({ id }: { id: string }) {
  return (
    <svg
      className="emblem"
      aria-hidden="true"
      viewBox="0 0 480 220"
      fill="none"
      stroke="currentColor"
    >
      {id === "BPH" &&
        Array.from({ length: 10 }, (_, i) => (
          <polygon
            key={i}
            points="135,110 212,-24 368,-24 445,110 368,244 212,244"
            transform={`translate(290 110) rotate(${i * 5}) scale(${1 - i * 0.092}) translate(-290 -110)`}
          />
        ))}
      {id === "Network" && (
        <>
          {Array.from({ length: 11 }, (_, i) => (
            <path
              key={i}
              d={`M0 ${30 + i * 16} Q140 ${270 - i * 15} 264 112 T500 ${20 + i * 19}`}
            />
          ))}
          {[
            [264, 112],
            [326, 64],
            [189, 137],
            [433, 84],
            [97, 127],
          ].map(([cx, cy]) => (
            <circle key={cx} cx={cx} cy={cy} r="5" fill="white" />
          ))}
        </>
      )}
      {id === "Creative" &&
        Array.from({ length: 14 }, (_, i) => (
          <rect
            key={i}
            x="210"
            y="25"
            width="170"
            height="170"
            transform={`rotate(${i * 6} 295 110)`}
          />
        ))}
      {id === "DNS" &&
        Array.from({ length: 18 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${i * 14} Q190 ${i * 14} 264 ${i * 20 - 66} T490 ${i * 10}`}
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="0.1 13"
          />
        ))}
    </svg>
  );
}

function Portrait({ name, image }: { name: string; image?: string | null }) {
  const words = name.split(" ");
  return (
    <div className="team-photo">
      {image ? (
        <Image unoptimized fill src={image} alt={name} />
      ) : (
        <span aria-hidden="true">
          {words[0][0] + words[words.length - 1][0]}
        </span>
      )}
    </div>
  );
}

export function Team({
  posts,
  groups,
  cover,
}: {
  posts: Post[];
  groups: Post[];
  cover?: Post;
}) {
  const [active, setActive] = useState(divisions[0].id);
  const [selected, select] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const nav = useRef<HTMLElement>(null);
  const profiles = roster.map((person) => ({
    ...person,
    post: posts.find((p) => matchesMember(p, person.name)),
  }));
  const other = posts.filter(
    (post) => !roster.some((person) => matchesMember(post, person.name)),
  );
  const extras = groups.filter(
    (g) => !coverSlots.some((slot) => slot.label === g.label),
  );
  const current = profiles[selected];
  const hero =
    groups.find((p) => p.label === coverSlots[0].label && p.image) ?? cover;
  function turn(direction: number) {
    select((n) => (n + direction + profiles.length) % profiles.length);
  }
  useEffect(() => {
    const sections = divisions.map((d) => document.getElementById(d.id));
    const track = () => {
      const top = (nav.current?.getBoundingClientRect().bottom ?? 130) + 36;
      const visible = sections.filter(
        (s) => s && s.getBoundingClientRect().top <= top,
      );
      setActive(visible.at(-1)?.id ?? divisions[0].id);
    };
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);
  return (
    <div className="editorial team">
      <header className="year-cover">
        {hero?.image ? (
          <Image
            unoptimized
            fill
            priority
            className="year-cover-image"
            src={hero.image}
            alt={hero.title}
          />
        ) : (
          <Emblem id="BPH" />
        )}
        <div className="wrap year-inner">
          <small>
            <i /> ETH–0　 /　 YEARBOOK　 /　 {period}
          </small>
          <h1>
            The people
            <br />
            behind
            <br />
            <em>ETH-0.</em>
          </h1>
          <div className="year-stats">
            <span>{roster.length} pengurus</span>
            <span>{number(divisions.length)} kelompok</span>
          </div>
          <a href="#BPH" className="year-start">
            <ArrowDown size={17} />
            Kenali tim
          </a>
        </div>
        {hero?.image && (
          <span className="photo-credit">{hero.title}　/　ETH-0</span>
        )}
      </header>
      <nav className="team-nav" ref={nav} aria-label="Kelompok pengurus">
        <div className="wrap">
          {divisions.map((d, i) => (
            <a
              key={d.id}
              href={"#" + d.id}
              aria-current={active === d.id ? "location" : undefined}
            >
              <span>{number(i + 1)}</span>
              {d.name}
            </a>
          ))}
        </div>
      </nav>
      <div className="wrap">
        {divisions.map((division, i) => {
          const group = groups.find((p) => p.label === coverSlots[i + 1].label);
          return (
            <section
              key={division.id}
              id={division.id}
              aria-labelledby={"heading-" + division.id}
              className="team-section"
            >
              <header
                className={
                  "division-cover" + (group?.image ? " with-group" : "")
                }
              >
                {group?.image ? (
                  <Image fill unoptimized src={group.image} alt={group.title} />
                ) : (
                  <Emblem id={division.id} />
                )}
                <div>
                  <small>
                    {number(i + 1)}　/　{number(division.people.length)}{" "}
                    PENGURUS
                  </small>
                  <h2 id={"heading-" + division.id}>{headlines[i]}</h2>
                </div>
              </header>
              {group?.body && <p>{group.body}</p>}
              <ul>
                {division.people.map(({ name, role }, j) => {
                  const index = profiles.findIndex((p) => p.name === name);
                  const photo = profiles[index].post;
                  const layout =
                    i !== 0 ? "regular" : j < 2 ? "lead" : "officer";
                  return (
                    <li
                      key={name}
                      className={layout}
                      style={{ animationDelay: (j % 4) * 70 + "ms" }}
                    >
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => {
                          select(index);
                          dialog.current?.showModal();
                        }}
                      >
                        <Portrait name={name} image={photo?.image} />
                        <span className="card-info">
                          <small>{role}</small>
                          <strong>{name}</strong>
                        </span>
                        <ArrowUpRight
                          className="card-arrow"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
        {other.length > 0 && (
          <>
            <h3>Profil lainnya</h3>
            <Collection team posts={other} />
          </>
        )}
        <Cards rows={extras} />
        <div className="team-end">
          <Link href="/galeri">Lihat galeri komunitas ↗</Link>
          <a href="#main">Kembali ke atas ↑</a>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="profile-name"
        className="profile-dialog"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") turn(-1);
          if (e.key === "ArrowRight") turn(1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="profile-inner">
          <button
            type="button"
            aria-label="Tutup profil"
            className="close-profile"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <Portrait name={current.name} image={current.post?.image} />
          <div className="profile-copy" aria-live="polite">
            <small>ETH-0　/　{period}</small>
            <h2 id="profile-name">{current.name}</h2>
            <p>
              {current.role} · {current.division}
            </p>
            {current.post?.body && <p>{current.post.body}</p>}
            {current.post?.link && (
              <a
                href={current.post.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {/^https:\/\/(www\.)?instagram\.com\//i.test(current.post.link)
                  ? "Instagram"
                  : "Tautan profil"}{" "}
                ↗
              </a>
            )}
            <div className="profile-pager">
              <button aria-label="Profil sebelumnya" onClick={() => turn(-1)}>
                <ArrowLeft />
              </button>
              <small>
                {number(selected + 1)} / {profiles.length}
              </small>
              <button aria-label="Profil berikutnya" onClick={() => turn(1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
