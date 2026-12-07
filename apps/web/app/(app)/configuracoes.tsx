import { useState } from "react";
import { View } from "react-native";
import { useAuth } from "../../src/auth/AuthProvider";
import { Button } from "../../src/components/form";
import { Card, PageTitle, SectionHeader, Text, Toggle } from "../../src/components/ui";
import { notificationPrefs } from "../../src/data/mock";

const recent = [
  { id: "n1", title: "Prova de Álgebra Linear", detail: "Daqui a 2 dias", tone: "bg-danger" },
  { id: "n2", title: "Faltas de Estruturas de Dados", detail: "5 de 7 — você está no limite", tone: "bg-warn" },
  { id: "n3", title: "Lista de Cálculo II", detail: "Entrega em 3 dias", tone: "bg-accent" },
];

export default function Configuracoes() {
  const { user, signOut } = useAuth();
  const [prefs, setPrefs] = useState<Record<string, boolean>>(
    Object.fromEntries(notificationPrefs.map((p) => [p.id, p.enabled])),
  );

  return (
    <>
      <PageTitle title="Configurações" subtitle="Seus dados e preferências" />

      <Card className="mb-6 p-6">
        <SectionHeader title="Perfil" />
        <Text className="text-[13px] text-muted">Nome</Text>
        <Text className="mb-4 mt-1 text-sm text-ink">{user?.name}</Text>
        <Text className="text-[13px] text-muted">Email</Text>
        <Text className="mt-1 text-sm text-ink">{user?.email}</Text>
      </Card>

      <SectionHeader title="Notificações" />
      <Card className="mb-6 p-2">
        {notificationPrefs.map((p, i) => (
          <View key={p.id} className={`flex-row items-center gap-4 px-4 py-3.5 ${i > 0 ? "border-t border-line" : ""}`}>
            <View className="flex-1">
              <Text className="text-[15px] text-ink">{p.label}</Text>
              <Text className="mt-0.5 text-[13px] text-muted">{p.description}</Text>
            </View>
            <Toggle value={prefs[p.id]} onChange={(v) => setPrefs((s) => ({ ...s, [p.id]: v }))} />
          </View>
        ))}
      </Card>

      <SectionHeader title="Recentes" />
      <Card className="mb-6 p-2">
        {recent.map((n, i) => (
          <View key={n.id} className={`flex-row items-center gap-3 px-4 py-3.5 ${i > 0 ? "border-t border-line" : ""}`}>
            <View className={`h-2 w-2 rounded-full ${n.tone}`} />
            <View className="flex-1">
              <Text className="text-[14px] text-ink">{n.title}</Text>
              <Text className="mt-0.5 text-[13px] text-muted">{n.detail}</Text>
            </View>
          </View>
        ))}
      </Card>

      <Button variant="secondary" label="Sair" onPress={signOut} />
      <Text className="text-center text-[11px] text-muted">Protótipo do frontend. Os dados exibidos são fictícios.</Text>
    </>
  );
}
