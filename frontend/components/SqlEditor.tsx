"use client";

import Editor from "@monaco-editor/react";

type SqlEditorProps = {
  query: string;
  setQuery: (value: string) => void;
};

export default function SqlEditor({
  query,
  setQuery,
}: SqlEditorProps) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 min-h-[420px]">

      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-lg">
          SQL Editor
        </h2>

        <span className="text-xs px-2 py-1 rounded-full bg-zinc-800 text-zinc-300">
          PostgreSQL
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-800">
        <Editor
          height="320px"
          defaultLanguage="sql"
          theme="vs-dark"
          value={query}
          onChange={(value) =>
            setQuery(value || "")
          }
          options={{
            minimap: {
              enabled: false,
            },
            fontSize: 14,
            fontFamily: "JetBrains Mono",
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </div>
    </div>
  );
}