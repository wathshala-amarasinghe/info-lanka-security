import { ArrowUpRight, MapPin } from "lucide-react";
import { company } from "@/content/company";
import { officeAddress } from "@/lib/site-config";

export function LocationMap() {
  const rawLatitude = process.env.NEXT_PUBLIC_OFFICE_LATITUDE?.trim();
  const rawLongitude = process.env.NEXT_PUBLIC_OFFICE_LONGITUDE?.trim();
  const latitude = rawLatitude ? Number(rawLatitude) : NaN;
  const longitude = rawLongitude ? Number(rawLongitude) : NaN;
  const hasOfficePin = latitude > -90 && latitude < 90 && longitude >= -180 && longitude <= 180;
  const center = hasOfficePin ? [latitude, longitude] : [7.15285, 80.05859];
  const [lat, lon] = center;
  const radius = hasOfficePin ? 0.009 : 0.04;
  const extent = [lon - radius, lat - radius, lon + radius, lat + radius]
    .map((coordinate) => coordinate.toFixed(6)).join(",");
  const query = new URLSearchParams({ bbox: extent, layer: "mapnik" });
  if (hasOfficePin) query.set("marker", `${lat},${lon}`);
  const embedUrl = `https://www.openstreetmap.org/export/embed.html?${query}`;
  const openUrl = new URL("https://www.openstreetmap.org/");
  if (hasOfficePin) {
    openUrl.searchParams.set("mlat", String(lat));
    openUrl.searchParams.set("mlon", String(lon));
  }
  openUrl.hash = `map=${hasOfficePin ? 16 : 13}/${lat}/${lon}`;
  const title = company.locality;

  return (
    <section className="location-map" aria-labelledby="location-title">
      <div className="location-map-heading">
        <MapPin aria-hidden="true" />
        <div>
          <h3 id="location-title">{title}</h3>
          <p>{officeAddress}</p>
        </div>
      </div>
      <iframe title={hasOfficePin ? "Office location map" : `Area map of ${title}`} src={embedUrl} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      <a className="location-map-link" href={openUrl.toString()} target="_blank" rel="noreferrer">{hasOfficePin ? "View office on map" : "View Veyangoda area map"} <ArrowUpRight aria-hidden="true" /></a>
    </section>
  );
}
