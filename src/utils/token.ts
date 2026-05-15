const TOKEN_KEY = "auth_token";

export const tokenStorage = {
    setToken(token: string){
        localStorage.setItem(TOKEN_KEY, token);
    },
    getToken(){
        return localStorage.getItem(TOKEN_KEY);
    },
    clearToken(){
        localStorage.removeItem(TOKEN_KEY);
    },
    hasToken(){
        return !!localStorage.getItem(TOKEN_KEY);
    },
};