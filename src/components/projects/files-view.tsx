
import { Button } from "@/components/ui/button";
import { Ghost, Upload } from "lucide-react";

export function FilesView() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-border bg-muted/20 p-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background">
        <Ghost className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-semibold">Centralize Project Assets</h3>
      <p className="text-muted-foreground">
        Upload or import a file to centralize project assets.
      </p>
      <Button>
        <Upload className="mr-2 h-4 w-4" />
        Upload File
      </Button>
    </div>
  );
}
