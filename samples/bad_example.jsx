import { useRouter } from "next/router";

export default function LoginPage() {
    const router = useRouter();

    const handleLogin = async () => {
        await login();
        // This should be flagged! Use navigation.push instead
        router.push("/dashboard");
    };

    const handleGoHome = () => {
        // This too!
        router.push("/");
    };

    return (
        <div>
            <h1>Login</h1>
            <button onClick={handleLogin}>Login</button>
            <button onClick={handleGoHome}>Go Home</button>
        </div>
    );
}
