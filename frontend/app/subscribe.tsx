import { Redirect, useLocalSearchParams } from "expo-router";

// Subscriptions are paused: route all /subscribe traffic to the Thank You page.
export default function SubscribeRedirect() {
  const params = useLocalSearchParams<{ reason?: string }>();
  return (
    <Redirect
      href={{
        pathname: "/thank-you",
        params: params.reason ? { reason: params.reason } : undefined,
      }}
    />
  );
}
