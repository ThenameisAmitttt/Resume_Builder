import React from 'react';
import ModernTemplate from '../Templates/ModernTemplate';
import ClassicTemplate from '../Templates/ClassicTemplate';
import CreativeTemplate from "../templates/CreativeTemplate";
import ATSMinimalTemplate from "../templates/ATSMinimalTemplate";
import { FileText, Download } from 'lucide-react';
import { defaultData } from './Editor';

export default function LivePreview({
  resumeData = defaultData,
  selectedTemplate = "modern"
}) {

  const templates = {
    modern: ModernTemplate,
    classic: ClassicTemplate,
    creative: CreativeTemplate,
    atsminimal: ATSMinimalTemplate
  }

  const SelectedTemplate =
    templates[selectedTemplate] || ModernTemplate

  return (
    <div className="flex-1 bg-slate-300/50 overflow-y-auto print:overflow-visible p-4 md:p-8 flex flex-col items-center h-full">

      {/* Print Styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }

          #resume-preview,
          #resume-preview * {
            visibility: visible;
          }

          #resume-preview {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 0;
          }

          @page {
            size: auto;
            margin: 0mm;
          }
        }
      `}</style>

      {/* Toolbar */}
      <div className="w-full max-w-[850px] flex justify-between items-center mb-6 print:hidden">

        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <FileText className="text-blue-600" />
          Live Preview
        </h2>

        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors shadow-sm"
        >
          <Download size={16} />
          Export PDF
        </button>

      </div>

      {/* Resume Preview */}
      <div
        id="resume-preview"
        className="bg-white w-full max-w-[850px] min-h-[1122px] shadow-2xl overflow-hidden transition-all duration-500 ease-in-out origin-top print:shadow-none"
      >

        <SelectedTemplate data={resumeData} />

      </div>

      <div className="h-16 w-full shrink-0 print:hidden"></div>

    </div>
  )
}