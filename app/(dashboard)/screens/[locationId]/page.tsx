import { ScreenDetailPage } from "@/components/dashboard/screen-detail-page";

interface ScreenDetailRouteProps {
  params: Promise<{ locationId: string }>;
}

export default async function ScreenDetailRoute({ params }: ScreenDetailRouteProps) {
  const { locationId } = await params;

  return <ScreenDetailPage locationId={locationId} />;
}
