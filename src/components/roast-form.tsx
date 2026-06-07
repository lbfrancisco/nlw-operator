"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { CodeEditor } from "./code-editor";

interface RoastFormProps {
  initialCode?: string;
}

export function RoastForm({ initialCode = "" }: RoastFormProps) {
  const [code, setCode] = useState(initialCode);
  const [roastMode, setRoastMode] = useState(true);

  const hasCode = code.trim().length > 0;

  return (
    <div className="flex w-full max-w-3xl flex-col gap-8">
      <CodeEditor
        value={code}
        onValueChange={setCode}
        lang="javascript"
        placeholder="// paste your code here..."
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <label
            htmlFor="roast-mode"
            className={twMerge(
              "flex items-center gap-2.5 font-mono text-[13px]",
              roastMode ? "text-accent-green" : "text-muted-foreground",
            )}
          >
            <Switch
              id="roast-mode"
              checked={roastMode}
              onCheckedChange={setRoastMode}
            />
            roast mode
          </label>
          <span className="font-mono text-subtle-foreground text-xs">
            {"// "}maximum sarcasm enabled
          </span>
        </div>

        <Button disabled={!hasCode}>$ roast_my_code</Button>
      </div>
    </div>
  );
}
