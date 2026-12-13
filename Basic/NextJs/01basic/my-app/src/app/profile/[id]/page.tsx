import { Suspense } from "react";

async function ProfileIdBadge({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <span className="p-2 ml-2 bg-orange-500 text-black">{id}</span>
  );
}

export default function UserProfile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div>
      <h1>Profile</h1>
      <hr />
      <p className="text-4xl">
        Profile page
        <Suspense fallback={<span className="p-2 ml-2 bg-orange-500 text-black">...</span>}>
          <ProfileIdBadge params={params} />
        </Suspense>
      </p>
    </div>
  );
}