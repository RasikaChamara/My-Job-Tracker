import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* index is the first card (Welcome) */}
      <Stack.Screen name="index" />
      {/* login is the second card */}
      <Stack.Screen name="login" />
      {/* (tabs) is the group that contains the footer */}
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
