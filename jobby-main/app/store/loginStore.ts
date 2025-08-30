import { action, makeAutoObservable } from "mobx";
import { apiEndpoints } from "~/config";

interface LoginApiResponse {
    jwt_token: string;
}

class LoginStore {
    // @observable
    username: string = "";
    // @observable
    password: string = "";
    // @observable
    isLoading: boolean = false;
    // @observable
    error: string | null = null;
    // @observable
    jwtToken: string | null = null;

    constructor() {
        makeAutoObservable(this);
    }

    // @action.bound
    setUsername(username: string) {
        this.username = username;
    }

    // @action.bound
    setPassword(password: string) {
        this.password = password;
    }

    // @action.bound
    setLoading(loading: boolean) {
        this.isLoading = loading;
    }

    // @action.bound
    setError(error: string | null) {
        this.error = error;
    }

    async performLogin(): Promise<void> {
        this.setLoading(true);
        this.setError(null);

        try {
            const res = await fetch(apiEndpoints.login, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: this.username,
                    password: this.password
                })
            });

            if (!res.ok) {
                throw new Error("Invalid username or password");
            }

            const response: LoginApiResponse = await res.json();
            const { jwt_token } = response;

            this.jwtToken = jwt_token;

        } catch (error: any) {
            this.setError(error.message || "Something went wrong");
        } finally {
            this.setLoading(false);
        }

    }
}

const loginStore = new LoginStore();
export default loginStore;
