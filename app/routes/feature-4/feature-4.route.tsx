import type { Route } from "./+types/feature-4.route";
export const loader = async ({ params }: Route.LoaderArgs) => {
  return { featureId: params.featureId };
};

export default function Feature4({ loaderData }: Route.ComponentProps) {
  const { featureId } = loaderData;
  return <div>{featureId}</div>;
}
