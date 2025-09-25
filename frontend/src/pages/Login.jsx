import { Button } from "@/components/ui/button";
import { Loader } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import toast from "react-hot-toast";
const Login = () => {
  const navigate = useNavigate();
  const { setLoginValues, isLoading, loginValues, loginUser } = useAuthStore();

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    return setLoginValues(name, value);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await loginUser();
    if (!res.error) {
      toast.success(res.message);
      navigate("/");
    } else {
      toast.error(res.message);
    }
  };
  return (
    <div className="w-full h-screen flex justify-center items-center font-['lexend']">
      <Card className="w-full max-w-sm ">
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>
            Enter your email below to register your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  name="email"
                  id="email"
                  type="email"
                  value={loginValues.email}
                  placeholder="m@example.com"
                  required
                  onChange={(e) => onChangeInput(e)}
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input
                  value={loginValues.password}
                  name="password"
                  id="password"
                  type="password"
                  required
                  onChange={(e) => onChangeInput(e)}
                />
              </div>
              <div className="grid gap-2">
                <Button type="submit" className="w-full">
                  {isLoading ? <Loader className="animate-spin" /> : "Login"}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <div className="mb-2">
            <p>
              Dont't have an account?{"  "}
              <span>
                <Link className="hover:underline text-blue-600" to="/register">
                  Register
                </Link>
              </span>
            </p>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};
export default Login;
