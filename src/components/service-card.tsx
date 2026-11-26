import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { services } from "@/content/home";

export function ServiceCard({ service }: { service: (typeof services)[number] }) {
  return (
    <article className="service-card" id={service.id}>
      <div className="service-image"><Image src={`/images/home/${service.id}.webp`} alt="" fill sizes="(max-width: 520px) 35vw, (max-width: 900px) 18vw, 15vw" /></div>
      <div className="service-copy">
        <h3>{service.name}</h3>
        <p>{service.description}</p>
        <Link className="learn" href={`/services/${service.id}`} aria-label={`Learn more about ${service.name}`}>Learn more <ArrowRight aria-hidden="true" /></Link>
      </div>
    </article>
  );
}
