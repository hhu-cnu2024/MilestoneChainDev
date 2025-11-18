import {
  BitcoinIcon,
  CoinsIcon,
  DollarSignIcon,
  EyeIcon,
  UsersIcon,
  ViewIcon,
} from "lucide-react";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "~/components/ui/card";

export default function ProjectCard() {
  return (
    <Link to="/my-project/my-projectId">
      <Card className="max-w-92">
        <CardHeader>
          <div className="flex flex-row justify-between items-center">
            <CardTitle>Sample Project</CardTitle>
            <div className="flex flex-row gap-2">
              <div className="flex flex-row text-xs gap-0.5">
                <BitcoinIcon size={17} />
                1.5BTC
              </div>
              <div className="flex flex-row text-xs gap-0.5">
                <UsersIcon size={17} /> 58
              </div>
            </div>
          </div>
          <CardDescription className="line-clamp-2 min-h-10">
            This is a sample Project. Let's join to support Project
          </CardDescription>
        </CardHeader>
        <CardContent>
          <img
            className="rounded-2xl w-2xl"
            src={
              "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/1.gif"
            }
          />
        </CardContent>
        <CardFooter>
          <Button className="w-full">
            <Link to="/project/projectId">Join</Link>
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
