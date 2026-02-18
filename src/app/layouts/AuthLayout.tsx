import Container from "@/components/Container";
import Card from "@/components/Card/Card";
import { Outlet } from "react-router-dom";
import { Button } from "@/components/Button";

const imageUrl =
  "https://images.unsplash.com/photo-1529539795054-3c162aab037a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
export const AuthLayout = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Container className="bg-linear-to-br from-[rgb(107,104,128)] to-[#5a566e] flex items-center justify-center">
        <Card className="overflow-hidden h-full w-full grid md:grid-cols-2">
          <div className="relative hidden md:block">
            <img
              src={imageUrl}
              alt="Desert"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-black/70" />
            <div className="absolute top-6 left-6 text-white text-2xl font-bold tracking-widest">
              L
            </div>

            <Button
              variant="secondary"
              className="absolute top-6 right-6 px-4 py-2 rounded-full"
            >
              Back to website →
            </Button>
          </div>
          <div className="min-w-90 w-full h-auto flex justify-center items-center p-0 md:p-1 lg:p-2">
            <Outlet />
          </div>
        </Card>
      </Container>
    </div>
  );
};
