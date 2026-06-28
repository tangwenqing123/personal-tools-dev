import React from 'react';
import ReactMarkdown from 'react-markdown';
import { CodeBlock } from './CodeBlock';
import type { Components } from 'react-markdown';

interface PreviewProps {
  content: string;
}

const customComponents: Components = {
  code({ node, className, children, ...props }) {
    const match = /language-(\w+)/.exec(className || '');
    const isInline = !node?.tagName;
    return !isInline && match ? (
      <CodeBlock code={String(children).replace(/\n$/, '')} language={match[1]} />
    ) : (
      <code className="bg-gray-700 rounded px-1.5 py-0.5 text-sm" {...props}>
        {children}
      </code>
    );
  },
  h1({ children }) {
    return (
      <h1 className="text-3xl font-bold text-white mb-4 pb-2 border-b border-gray-700">
        {children}
      </h1>
    );
  },
  h2({ children }) {
    return (
      <h2 className="text-2xl font-semibold text-gray-100 mb-3">
        {children}
      </h2>
    );
  },
  h3({ children }) {
    return (
      <h3 className="text-xl font-medium text-gray-200 mb-2">
        {children}
      </h3>
    );
  },
  p({ children }) {
    return (
      <p className="text-gray-300 mb-3 leading-relaxed">
        {children}
      </p>
    );
  },
  ul({ children }) {
    return (
      <ul className="list-disc list-outside text-gray-300 mb-3 pl-5 space-y-1">
        {children}
      </ul>
    );
  },
  ol({ children }) {
    return (
      <ol className="list-decimal list-outside text-gray-300 mb-3 pl-5 space-y-1">
        {children}
      </ol>
    );
  },
  li({ children }) {
    return <li className="text-gray-300">{children}</li>;
  },
  a({ href, children }) {
    return (
      <a
        href={href}
        className="text-blue-400 hover:text-blue-300 underline transition-colors"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  },
  blockquote({ children }) {
    return (
      <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-400 my-3 bg-gray-800/50 rounded-r py-1">
        {children}
      </blockquote>
    );
  },
  table({ children }) {
    return (
      <div className="overflow-x-auto my-3">
        <table className="w-full border-collapse">
          {children}
        </table>
      </div>
    );
  },
  th({ children }) {
    return (
      <th className="border border-gray-600 px-3 py-2 bg-gray-800 text-left font-semibold text-gray-200">
        {children}
      </th>
    );
  },
  td({ children }) {
    return (
      <td className="border border-gray-600 px-3 py-2 text-gray-300">
        {children}
      </td>
    );
  },
  hr() {
    return <hr className="border-gray-700 my-4" />;
  },
};

export const Preview = React.memo(function Preview({ content }: PreviewProps) {
  return (
    <div className="h-full overflow-auto bg-dark-card p-6">
      <div className="prose prose-invert max-w-none">
        <ReactMarkdown components={customComponents}>
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
});
