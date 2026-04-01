import { useNavigation } from "@/hooks/useNavigation";

export default function LoginPage() {
    const navigation = useNavigation();

    const handleLogin = async () => {
        await login();
        // Clean: using navigation instead of router
        navigation.push("/dashboard");
    };

    const handleGoHome = () => {
        navigation.push("/");
    };

    return (
        <div>
            <h1>Login</h1>
            <button onClick={handleLogin}>Login</button>
            <button onClick={handleGoHome}>Go Home</button>
        </div>
    );
}
