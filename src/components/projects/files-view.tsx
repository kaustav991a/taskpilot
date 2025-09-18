
import Image from "next/image";
import type { File } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { format, parseISO } from "date-fns";
import { Upload, Star, MoreHorizontal, ChevronDown, Tag, UploadCloud } from "lucide-react";

interface FilesViewProps {
  files: File[];
}

export function FilesView({ files }: FilesViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Files</h2>
          <p className="text-muted-foreground">
            Centralize project assets and keep your team in sync.
          </p>
        </div>
        <div className="flex items-center gap-2">
           <Button variant="outline">
              <span>Create</span>
              <ChevronDown className="ml-2 h-4 w-4" />
           </Button>
           <Button>
              <Upload className="mr-2 h-4 w-4" />
              Upload File
           </Button>
        </div>
      </div>

      <Card>
        {files.length > 0 ? (
          <div className="p-4">
            {files.map(file => (
                <div key={file.id} className="flex items-center justify-between rounded-lg p-3 hover:bg-muted/50">
                  <div className="flex items-center gap-4">
                      <div className="relative h-16 w-24 flex-shrink-0">
                          <Image 
                              src={file.thumbnailUrl} 
                              alt={`Thumbnail for ${file.name}`}
                              fill
                              className="rounded-md object-cover"
                              data-ai-hint="screenshot"
                          />
                      </div>
                      <div className="flex flex-col">
                          <h3 className="font-semibold">{file.name}</h3>
                          <p className="text-xs text-muted-foreground">
                              {format(parseISO(file.uploadedAt), "MMM d 'at' p")} by {file.uploadedBy}
                          </p>
                          <p className="text-xs text-muted-foreground">
                              {(file.sizeInKb / 1024).toFixed(2)} MB
                          </p>
                          <div className="mt-1">
                              <Button variant="link" className="h-auto p-0 text-xs text-primary">
                                  <Tag className="mr-1 h-3 w-3" />
                                  Add tags
                              </Button>
                          </div>
                      </div>
                  </div>
                  <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon">
                          <Star className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                      </Button>
                  </div>
                </div>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted bg-muted/20 p-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-background">
              <UploadCloud className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">No files uploaded</h3>
            <p className="mb-4 mt-2 text-sm text-muted-foreground">
              Upload files to this project to get started.
            </p>
            <Button>
              <Upload className="mr-2 h-4 w-4" />
              Upload File
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
