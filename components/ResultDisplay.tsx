
import React from 'react';

interface ResultDisplayProps {
  content: string;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ content }) => {
  // A simple markdown-to-HTML parser.
  const formattedHtml = content
    .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mt-6 mb-3 text-teal-400">$1</h2>')
    .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold mt-4 mb-2 text-teal-300">$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/^\* (.*$)/gim, '<li class="ml-6 list-disc">$1</li>')
    .replace(/^• (.*$)/gim, '<li class="ml-6 list-disc">$1</li>')
    .replace(/\n/g, '<br />')
    // Fix lists by wrapping them
    .replace(/<li class="ml-6 list-disc">/g, '<ul><li class="ml-6 list-disc">')
    .replace(/<\/li><br \/><ul>/g, '</li><ul>')
    .replace(/<\/li><br \/>(?!<li)/g, '</li></ul><br />')


  return (
    <div className="bg-slate-800/50 rounded-lg p-6 w-full space-y-4 text-slate-300 leading-relaxed">
      <div dangerouslySetInnerHTML={{ __html: formattedHtml }} />
    </div>
  );
};

export default ResultDisplay;
