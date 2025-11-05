import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface DevLoginProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

const DevLogin = ({ isOpen, onClose, onLoginSuccess }: DevLoginProps) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { toast } = useToast();

  const handleLogin = () => {
    if (username === "dev" && password === "H4k3r") {
      toast({
        title: "🔓 Developer Mode Activated",
        description: "Welcome, developer!",
      });
      onLoginSuccess();
      onClose();
      setUsername("");
      setPassword("");
      setError("");
    } else {
      setError("Invalid credentials");
    }
  };

  const handleClose = () => {
    setUsername("");
    setPassword("");
    setError("");
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md bg-background/95 border-primary">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary">Developer Access</DialogTitle>
          <DialogDescription>
            Enter developer credentials to unlock dev features
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="bg-background border-primary/50"
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="bg-background border-primary/50"
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            />
          </div>
          {error && (
            <p className="text-sm text-red-500 text-center">{error}</p>
          )}
          <Button
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-primary to-secondary"
          >
            Login
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DevLogin;
