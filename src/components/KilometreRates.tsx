import type { Vehicle } from "@/lib/site-data";

export function KilometreRates({ rates }: { rates: Vehicle["perKm"] }) {
  if (!rates) return null;
  return (
    <div className="mt-3 flex flex-wrap justify-between gap-2 rounded-xl bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-900">
      <span>Self-drive ₹{rates.selfDrive}/km</span>
      <span>With driver ₹{rates.withDriver}/km</span>
    </div>
  );
}
