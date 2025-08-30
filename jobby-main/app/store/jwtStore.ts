import { makeAutoObservable } from "mobx";

class JwtStore {
    jwtToken: string | null = null;

    constructor() {
        makeAutoObservable(this);
        // Initialize from localStorage
    }

    get isAuthenticated() {
        return this.jwtToken;
    }

    initStore() {
        if (typeof window !== "undefined") {
            const accessToken = window.localStorage.getItem("at");
            this.jwtToken = accessToken ? JSON.parse(accessToken) : '';
        }
    }

    setJwtToken(token: string | null) {
        this.jwtToken = token;
    }

    clearJwtToken() {
        this.jwtToken = null;
        if (typeof window !== "undefined") {
            window.localStorage.removeItem("at");
        }
    }

}

const jwtStore = new JwtStore();
export default jwtStore;