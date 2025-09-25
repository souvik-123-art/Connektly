import React, { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "./ui/mode-toggle";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
const Header = () => {
  const { user, logged, logout } = useAuthStore();
  const navigate = useNavigate();
  return (
    <section className="w-full bg-[#f1f1f1] dark:bg-[#1e1e1e] shadow-md dark:shadow-white/10 sticky top-0 left-0 z-50">
      <div className="container mx-auto">
        <nav className="px-6 py-4  flex items-center justify-between">
          <div className="logo w-auto h-8">
            <Link to={"/"}>
              <img
                src="/connektly_logo.png"
                className="w-full h-full object-cover"
                alt="connectly_logo"
              />
            </Link>
          </div>
          {logged ? (
            <div className="flex items-center justify-center gap-5">
              <Avatar>
                <AvatarImage src={user?.avatar || "/profile.png"} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <Button
                onClick={() => {
                  logout().then(() => {
                    navigate("/login");
                  });
                }}
                variant="destructive"
              >
                Logout
              </Button>
              <ModeToggle />
            </div>
          ) : (
            <div className="flex items-center justify-center gap-5">
              <Link
                className="text-black/80 dark:text-white font-light dark:hover:text-blue-600 hover:text-blue-600 transition duration-200"
                to={"/login"}
              >
                Login
              </Link>
              <Link
                className="text-black/80 dark:text-white font-light dark:hover:text-blue-600 hover:text-blue-600 transition duration-200"
                to={"/Register"}
              >
                Register
              </Link>
              <ModeToggle />
            </div>
          )}
        </nav>
      </div>
    </section>
  );
};

export default Header;
