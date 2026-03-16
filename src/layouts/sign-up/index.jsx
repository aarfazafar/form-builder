import API from "@/api"
import LoginForm from "./sign-up-form";
const {default: useSessionStore} = require('@/store/session');
const {useRouter} = require('next/navigation');

const SignUp = () => {
  const router = useRouter();
  const signup = useSessionStore(state => state.signup);
  const isLoading = useSessionStore(state => state.isLoading);
  const loadingStart = useSessionStore(state => state.loadingStart);
  const loadingStop = useSessionStore(state => state.loadingStop);

  const signupSubmit = data => {
    const formData = {
      ...data,
    };
    loadingStart();
    API.auth.Signup(formData).then((response) => {
      if(response.status === 200) signup(response?.data?.access_token);
    }).finally(() => {
      loadingStop();
    });
  };

  const _this = {
    isLoading,
    signupSubmit
  };

  return <LoginForm {..._this} />
};

export default SignUp;