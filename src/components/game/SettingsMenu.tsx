import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { X, Volume2, VolumeX, Monitor, Gamepad2 } from "lucide-react";

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  soundVolume: number;
  musicVolume: number;
  showFPS: boolean;
  particleEffects: boolean;
  screenShake: boolean;
  touchSensitivity: number;
}

interface SettingsMenuProps {
  onClose: () => void;
  settings: GameSettings;
  onSettingsChange: (settings: GameSettings) => void;
}

const SettingsMenu = ({ onClose, settings, onSettingsChange }: SettingsMenuProps) => {
  const updateSetting = <K extends keyof GameSettings>(
    key: K,
    value: GameSettings[K]
  ) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl bg-background/95 backdrop-blur border-primary/20">
        <CardHeader className="border-b border-primary/20">
          <div className="flex items-center justify-between">
            <CardTitle className="text-3xl font-bold text-primary">
              Settings
            </CardTitle>
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-primary"
            >
              <X className="w-6 h-6" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-6 pt-6 max-h-[70vh] overflow-y-auto">
          {/* Audio Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xl font-semibold text-primary">
              <Volume2 className="w-5 h-5" />
              <h3>Audio</h3>
            </div>

            <div className="space-y-4 pl-7">
              <div className="flex items-center justify-between">
                <Label htmlFor="sound-effects" className="text-base cursor-pointer">
                  Sound Effects
                </Label>
                <Switch
                  id="sound-effects"
                  checked={settings.soundEnabled}
                  onCheckedChange={(checked) => updateSetting("soundEnabled", checked)}
                />
              </div>

              {settings.soundEnabled && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm text-muted-foreground">
                      Sound Volume
                    </Label>
                    <span className="text-sm text-muted-foreground">
                      {settings.soundVolume}%
                    </span>
                  </div>
                  <Slider
                    value={[settings.soundVolume]}
                    onValueChange={([value]) => updateSetting("soundVolume", value)}
                    min={0}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                </div>
              )}

              <div className="flex items-center justify-between">
                <Label htmlFor="music" className="text-base cursor-pointer">
                  Music
                </Label>
                <Switch
                  id="music"
                  checked={settings.musicEnabled}
                  onCheckedChange={(checked) => updateSetting("musicEnabled", checked)}
                />
              </div>

              {settings.musicEnabled && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm text-muted-foreground">
                      Music Volume
                    </Label>
                    <span className="text-sm text-muted-foreground">
                      {settings.musicVolume}%
                    </span>
                  </div>
                  <Slider
                    value={[settings.musicVolume]}
                    onValueChange={([value]) => updateSetting("musicVolume", value)}
                    min={0}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Graphics Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xl font-semibold text-primary">
              <Monitor className="w-5 h-5" />
              <h3>Graphics</h3>
            </div>

            <div className="space-y-4 pl-7">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="particle-effects" className="text-base cursor-pointer">
                    Particle Effects
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Visual effects for impacts and explosions
                  </p>
                </div>
                <Switch
                  id="particle-effects"
                  checked={settings.particleEffects}
                  onCheckedChange={(checked) => updateSetting("particleEffects", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="screen-shake" className="text-base cursor-pointer">
                    Screen Shake
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Camera shake on hits
                  </p>
                </div>
                <Switch
                  id="screen-shake"
                  checked={settings.screenShake}
                  onCheckedChange={(checked) => updateSetting("screenShake", checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="show-fps" className="text-base cursor-pointer">
                    Show FPS
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Display frames per second
                  </p>
                </div>
                <Switch
                  id="show-fps"
                  checked={settings.showFPS}
                  onCheckedChange={(checked) => updateSetting("showFPS", checked)}
                />
              </div>
            </div>
          </div>

          {/* Controls Settings */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xl font-semibold text-primary">
              <Gamepad2 className="w-5 h-5" />
              <h3>Controls</h3>
            </div>

            <div className="space-y-4 pl-7">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label className="text-base">Touch Sensitivity</Label>
                  <span className="text-sm text-muted-foreground">
                    {settings.touchSensitivity}x
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Adjust how responsive touch controls are
                </p>
                <Slider
                  value={[settings.touchSensitivity]}
                  onValueChange={([value]) => updateSetting("touchSensitivity", value)}
                  min={0.5}
                  max={2}
                  step={0.1}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          {/* Reset Button */}
          <div className="pt-4 border-t border-primary/20">
            <Button
              onClick={() => {
                const defaultSettings: GameSettings = {
                  soundEnabled: true,
                  musicEnabled: true,
                  soundVolume: 70,
                  musicVolume: 50,
                  showFPS: false,
                  particleEffects: true,
                  screenShake: true,
                  touchSensitivity: 1,
                };
                onSettingsChange(defaultSettings);
              }}
              variant="outline"
              className="w-full"
            >
              Reset to Defaults
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsMenu;
