import { ReactNode } from "react";

interface CodeBlockProps {
  children: ReactNode;
  language?: string;
  title?: string;
}

export default function CodeBlock({ children, language = "typescript", title }: CodeBlockProps) {
  return (
    <div className="my-6">
      {title && (
        <div className="bg-gray-800 text-gray-300 px-4 py-2 text-sm font-semibold rounded-t-lg border-b border-gray-700">
          {title}
        </div>
      )}
      <pre className={`code-block ${title ? 'rounded-t-none' : ''} relative`}>
        {language && !title && (
          <span className="absolute top-2 right-2 text-xs text-gray-500 uppercase">{language}</span>
        )}
        <code>{children}</code>
      </pre>
    </div>
  );
}
