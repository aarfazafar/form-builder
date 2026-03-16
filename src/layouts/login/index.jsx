import API from "@/api"
import LoginForm from "./login-form";
const {default: useSessionStore} = require('@/store/session');
const {useRouter} = require('next/navigation');

const Login = () => {
  const router = useRouter();
  const login = useSessionStore(state => state.login);
  const isLoading = useSessionStore(state => state.isLoading);
  const loadingStart = useSessionStore(state => state.loadingStart);
  const loadingStop = useSessionStore(state => state.loadingStop);

  const loginSubmit = data => {
    const formData = {
      ...data,
    };
    loadingStart();
    API.auth.Login(formData).then((response) => {
      if(response) login(response);
    }).finally(() => {
      loadingStop();
    });
  };

  const _this = {
    isLoading,
    loginSubmit
  };

  return <LoginForm {..._this} />
};

export default Login;