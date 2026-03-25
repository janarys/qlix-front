import { Main } from "@/components/v2/main/main";

export default async function SellerPage({
  params: { id },
}: {
  params: { id: string };
}) {
  return <Main>{id}</Main>;
}
