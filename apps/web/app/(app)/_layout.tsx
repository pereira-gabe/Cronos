import { Redirect, Slot, usePathname } from "expo-router";
import { ComponentRef, useEffect, useRef } from "react";
import { ScrollView, View, useWindowDimensions } from "react-native";
import { useAuth } from "../../src/auth/AuthProvider";
import { AddMenu } from "../../src/components/AddMenu";
import { MobileHeader, TabBar, TopNav } from "../../src/components/Navbar";
import { PageTransition } from "../../src/components/PageTransition";
import { ToastHost, ToastProvider } from "../../src/components/Toast";
import { DataProvider } from "../../src/data/store";

export default function AppLayout() {
  const { user, loading } = useAuth();
  const wide = useWindowDimensions().width >= 768;
  const path = usePathname();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);

  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: false });
  }, [path]);

  if (loading) return null;

  // FIXME(prototype): route guard only on the client. With a backend, the API validates the token on every request.
  if (!user) return <Redirect href="/login" />;

  return (
    <DataProvider>
      <ToastProvider>
        <View className="flex-1 bg-bg">
          {wide ? <TopNav /> : <MobileHeader />}
          <View className="flex-1">
            <ScrollView ref={scroll} className="flex-1">
              <View className={`w-full max-w-[1080px] self-center ${wide ? "px-8 py-10" : "px-5 pb-24 pt-8"}`}>
                <PageTransition>
                  <Slot />
                </PageTransition>
              </View>
            </ScrollView>
            <ToastHost />
            {wide || path.startsWith("/novo") ? null : <AddMenu variant="fab" />}
          </View>
          {wide ? null : <TabBar />}
        </View>
      </ToastProvider>
    </DataProvider>
  );
}
