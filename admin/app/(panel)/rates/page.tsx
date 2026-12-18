import RatesPanel from "@/components/RatesPanel";
import { requireAuth } from "@/lib/auth";
import { marketRates, savedRates } from "@/lib/rates";

export default async function RatesPage() {
  await requireAuth();
  const [saved, market] = await Promise.all([savedRates(), marketRates()]);
  return <RatesPanel saved={saved} market={market} />;
}
