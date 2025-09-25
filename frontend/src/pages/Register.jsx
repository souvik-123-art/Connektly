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
const Register = () => {
  const navigate = useNavigate();
  const { setRegisterValues, isLoading, registerValues, registerUser } =
    useAuthStore();

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    return setRegisterValues(name, value);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await registerUser();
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
                <Label htmlFor="name">Username</Label>
                <Input
                  value={registerValues.name}
                  name="name"
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  required
                  onChange={(e) => onChangeInput(e)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  name="email"
                  id="email"
                  type="email"
                  value={registerValues.email}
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
                  value={registerValues.password}
                  name="password"
                  id="password"
                  type="password"
                  required
                  onChange={(e) => onChangeInput(e)}
                />
              </div>
              <div className="grid gap-2">
                <Button type="submit" className="w-full">
                  {isLoading ? <Loader className="animate-spin" /> : "Register"}
                </Button>
              </div>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <div className="mb-2">
            <p>
              Already have an account?{"  "}
              <span>
                <Link className="hover:underline text-blue-600" to="/login">
                  Login
                </Link>
              </span>
            </p>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
};
export default Register;
