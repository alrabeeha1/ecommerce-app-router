
import { cookies } from "next/headers";

export default async function ServerCurrency() {
  const cookieStore = await cookies();

  const currency = cookieStore.get("currency")?.value ?? "USD";

  return (
    <div className="alert alert-info mt-3">
      <h5>Server-side Cookie Reading</h5>
      <p className="mb-0">
        Your selected currency is: <strong>{currency}</strong>
      </p>
    </div>
  );
}
