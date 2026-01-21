import {LoginGoogleButton} from "@/components/login-button";
import { Metadata } from "next"

export const metadata : Metadata ={
    title: "Sign In"
};

const SignInPage = ({
  searchParams,
}: {
  searchParams?: { redirect_url?: string };
}) => {
  const params = searchParams?.redirect_url;

  const redirectUrl = params ? `/${params}` : "/";

  return (
    <div className="min-h-screen flex items-center">
      <div className="bg-white w-96 mx-auto rounded-sm shadow p-8">
        <h1 className="text-xl font-bold mb-1">Sign In</h1>
        <p className="font-medium mb-5 text-gray-500">
          Sign In To Your Account
        </p>
        <div className="py-4 text-center">
          <LoginGoogleButton redirectUrl={redirectUrl} />
        </div>
      </div>
    </div>
  );
};

export default SignInPage