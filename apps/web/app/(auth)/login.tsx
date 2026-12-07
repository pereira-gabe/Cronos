import { Link } from "expo-router";
import { useRef, useState } from "react";
import { Pressable, View } from "react-native";
import { useAuth } from "../../src/auth/AuthProvider";
import { DUMMY_USER } from "../../src/auth/dummy";
import { isEmail } from "../../src/auth/validate";
import { Button, Field, InputRef, PrototypeNotice } from "../../src/components/form";
import { Logo } from "../../src/components/Logo";
import { Text } from "../../src/components/ui";

type Errors = { email?: string; password?: string; form?: string };

export default function Login() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const passwordRef = useRef<InputRef>(null);

  async function submit() {
    const next: Errors = {};
    if (!isEmail(email)) next.email = "Informe um email válido, como nome@exemplo.com.";
    if (!password) next.password = "Informe sua senha.";
    setErrors(next);
    if (next.email || next.password) return;

    setBusy(true);
    const result = await signIn(email, password);
    setBusy(false);
    // On success, the (auth) layout redirects to the overview.
    if (!result.ok) setErrors({ form: result.error });
  }

  // FIXME(prototype): shortcut to test without typing. Remove it along with the dummy credential.
  function fillDummy() {
    setEmail(DUMMY_USER.email);
    setPassword(DUMMY_USER.password);
    setErrors({});
  }

  return (
    <View className="gap-8">
      <View className="items-center">
        <Logo variant="full" size={148} />
      </View>

      <View className="gap-1">
        <Text className="font-mono-sb text-2xl tracking-tight text-ink">Entrar</Text>
        <Text className="text-[13px] text-muted">Acesse suas disciplinas, prazos e faltas.</Text>
      </View>

      <View className="gap-5">
        <Field
          label="Email"
          value={email}
          onChangeText={setEmail}
          error={errors.email}
          autoComplete="email"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
          onSubmitEditing={() => passwordRef.current?.focus()}
          placeholder="nome@exemplo.com"
        />
        <Field
          ref={passwordRef}
          label="Senha"
          value={password}
          onChangeText={setPassword}
          error={errors.password}
          autoComplete="current-password"
          secureTextEntry={!show}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="go"
          onSubmitEditing={submit}
          trailing={
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={show ? "Ocultar senha" : "Mostrar senha"}
              onPress={() => setShow((v) => !v)}
              hitSlop={8}
              className="px-3 py-3"
            >
              <Text className="text-[13px] text-accent">{show ? "Ocultar" : "Mostrar"}</Text>
            </Pressable>
          }
        />

        {errors.form ? (
          <Text role="alert" className="text-[13px] text-danger">
            {errors.form}
          </Text>
        ) : null}

        <Button label="Entrar" loadingLabel="Entrando…" loading={busy} onPress={submit} />
      </View>

      <View className="flex-row justify-center gap-2">
        <Text className="text-[13px] text-muted">Ainda não tem conta?</Text>
        <Link href={"/cadastro" as any} asChild>
          <Pressable accessibilityRole="link" hitSlop={8}>
            <Text className="text-[13px] font-mono-md text-accent">Criar conta</Text>
          </Pressable>
        </Link>
      </View>

      <PrototypeNotice>
        Protótipo sem servidor. Para testar, entre com {DUMMY_USER.email} e a senha {DUMMY_USER.password}.{" "}
        <Text onPress={fillDummy} accessibilityRole="button" className="text-[13px] font-mono-md text-accent">
          Preencher
        </Text>
      </PrototypeNotice>
    </View>
  );
}
