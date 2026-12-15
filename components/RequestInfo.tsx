
import { headers } from "next/headers";

export default async function RequestInfo() {
  const headersList = await headers();

  const userAgent = headersList.get("user-agent");
  const host = headersList.get("host");

  return (
    <div className="card p-3 mt-4">
      <h5>Request Information</h5>

      <p>
        <strong>Host:</strong> {host}
      </p>

      <p>
        <strong>Browser Information:</strong>
      </p>

      <small className="text-muted">
        {userAgent}
      </small>
    </div>
  );
}
