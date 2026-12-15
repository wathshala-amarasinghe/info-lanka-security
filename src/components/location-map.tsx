import { ArrowUpRight, MapPin } from "lucide-react";
import { company } from "@/content/company";
import { officeAddress } from "@/lib/site-config";
import { InteractiveLocationMap } from "./interactive-location-map";

export function LocationMap() {
  const rawLatitude = process.env.NEXT_PUBLIC_OFFICE_LATITUDE?.trim();
  const rawLongitude = process.env.NEXT_PUBLIC_OFFICE_LONGITUDE?.trim();
  const latitude = rawLatitude ? Number(rawLatitude) : NaN;
  const longitude = rawLongitude ? Number(rawLongitude) : NaN;
  const hasOfficePin = latitude > -90 && latitude < 90 && longitude >= -180 && longitude <= 180;
  const [lat, lon] = hasOfficePin ? [latitude, longitude] : [7.15285, 80.05859];
  const zoom = hasOfficePin ? 16 : 14;
  const openUrl = new URL("https://www.openstreetmap.org/");
  openUrl.searchParams.set("mlat", String(lat));
  openUrl.searchParams.set("mlon", String(lon));
  openUrl.hash = `map=${zoom}/${lat}/${lon}`;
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
      <InteractiveLocationMap latitude={lat} longitude={lon} zoom={zoom} label={hasOfficePin ? "Office location map" : `Area map of ${title}`} />
      <div className="location-map-footer">
        <a className="location-map-link" href={openUrl.toString()} target="_blank" rel="noreferrer">{hasOfficePin ? "View office on map" : "View Veyangoda area map"} <ArrowUpRight aria-hidden="true" /></a>
        {!hasOfficePin && <p className="location-map-note">Pin shows the Veyangoda area.</p>}
      </div>
    </section>
  );
}
