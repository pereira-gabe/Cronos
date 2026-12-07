import { Link } from "expo-router";
import { useRef, useState } from "react";
import { Pressable, View } from "react-native";
import { useAuth } from "../../src/auth/AuthProvider";
import { MIN_PASSWORD, isEmail } from "../../src/auth/validate";
import { Button, Field, InputRef, PrototypeNotice } from "../../src/components/form";
import { Logo } from "../../src/components/Logo";
import { Text } from "../../src/components/ui";

type Errors = { name?: string; email?: string; password?: string; confirm?: string; form?: string };

export default function SignUp() {
  const { signUp } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const emailRef = useRef<InputRef>(null);
  const passwordRef = useRef<InputRef>(null);
  const confirmRef = useRef<InputRef>(null);

  async function submit() {
    const next: Errors = {};
    if (!name.trim()) next.name = "Informe seu nome.";
    if (!isEmail(email)) next.email = "Informe um email válido, como nome@exemplo.com.";
    if (password.length < MIN_PASSWORD) next.password = `A senha precisa ter pelo menos ${MIN_PASSWORD} caracteres.`;
    if (confirm !== password) next.confirm = "As senhas não coincidem. Digite a mesma senha nos dois campos.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setBusy(true);
    const result = await signUp(name, email, password);
    setBusy(false);
    // On success, the (auth) layout redirects to the overview.
    if (!result.ok) setErrors({ form: result.error });
  }

  return (
    <View className="gap-8">
      <View className="items-center">
        <Logo variant="full" size={148} />
      </View>

      <View className="gap-1">
        <Text className="font-mono-sb text-2xl tracking-tight text-ink">Criar conta</Text>
        <Text className="text-[13px] text-muted">Leva menos de um minuto. Só precisa de nome, email e senha.</Text>
      </View>

      <View className="gap-5">
        <Field
          label="Nome"
          value={name}
          onChangeText={setName}
          error={errors.name}
          autoComplete="name"
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => emailRef.current?.focus()}
        />
        <Field
          ref={emailRef}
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
          autoComplete="new-password"
          secureTextEntry={!show}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
          onSubmitEditing={() => confirmRef.current?.focus()}
          placeholder={`Mínimo de ${MIN_PASSWORD} caracteres`}
          trailing={
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={show ? "Ocultar senhas" : "Mostrar senhas"}
              onPress={() => setShow((v) => !v)}
              hitSlop={8}
              className="px-3 py-3"
            >
              <Text className="text-[13px] text-accent">{show ? "Ocultar" : "Mostrar"}</Text>
            </Pressable>
          }
        />
        <Field
          ref={confirmRef}
          label="Confirmar senha"
          value={confirm}
          onChangeText={setConfirm}
          error={errors.confirm}
          autoComplete="new-password"
          secureTextEntry={!show}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="go"
          onSubmitEditing={submit}
        />

        {errors.form ? (
          <Text role="alert" className="text-[13px] text-danger">
            {errors.form}
          </Text>
        ) : null}

        <Button label="Criar conta" loadingLabel="Criando conta…" loading={busy} onPress={submit} />
      </View>

      <View className="flex-row justify-center gap-2">
        <Text className="text-[13px] text-muted">Já tem conta?</Text>
        <Link href={"/login" as any} asChild>
          <Pressable accessibilityRole="link" hitSlop={8}>
            <Text className="text-[13px] font-mono-md text-accent">Entrar</Text>
          </Pressable>
        </Link>
      </View>

      <PrototypeNotice>Protótipo sem servidor: a conta criada existe só nesta aba e some ao recarregar a página.</PrototypeNotice>
    </View>
  );
}
