export const config = {
  path: "/api/enquiries",
  rateLimit: { windowLimit: 8, windowSize: 60, aggregateBy: ["ip", "domain"] },
};

export default async function limitEnquiries(_request, context) {
  return context.next();
}
