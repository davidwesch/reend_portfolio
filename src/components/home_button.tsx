import { HomeIcon } from "lucide-react";
import { Button } from "reend-components";

export default function HomeButton() {
    return (
        <div className="fixed top-6 left-6">
            <Button
                variant={'icon'}
                size={'icon'}
                onClick={() => window.location.href = '/'}
            >
                <HomeIcon></HomeIcon>
            </Button>
        </div>
    );
}