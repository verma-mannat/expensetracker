import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FileText, Sparkles, FolderOpen, Sliders } from "lucide-react";
import { useTransactions } from "../../context/TransactionsContext";
import { formatCurrency } from "../../lib/format";
import { useTheme } from "../../context/ThemeContext";
import { getChartTheme } from "../../lib/chartColors";
import { toast } from "react-hot-toast";

// Sub-component Imports
import SummaryCard from "../../components/Reports/SummaryCard";
import ReportCard, { TEMPLATES, ReportTemplate } from "../../components/Reports/ReportCard";
import ReportTable, { GeneratedReport } from "../../components/Reports/ReportTable";
import PreviewModal from "../../components/Reports/PreviewModal";
import { CSVUploader } from "../../components/ImportExport/CSVUploader";
import { PDFExporter, PDFTemplate } from "../../components/ImportExport/PDFExporter";
import { ExportCard } from "../../components/ImportExport/ExportCard";
import { ImportCard } from "../../components/ImportExport/ImportCard";
import { FileManager, ExportedFile } from "../../components/ImportExport/FileManager";
import { AIInsights } from "../AIInsights/AIInsights";

// Shimmer skeletons
import SkeletonCard from "../../components/Loading/SkeletonCard";
import ChartSkeleton from "../../components/Loading/ChartSkeleton";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const INITIAL_REPORTS: GeneratedReport[] = [
  { id: "rep-f-1", name: "Monthly Report July PDF", created: "2026-07-10", fileType: "PDF", status: "Completed" },
  { id: "rep-f-2", name: "Yearly Growth Report 2025 PDF", created: "2026-07-08", fileType: "PDF", status: "Completed" },
  { id: "rep-f-3", name: "Weekly Pacing Stats PDF", created: "2026-07-05", fileType: "PDF", status: "Completed" },
];

const INITIAL_ARCHIVE_FILES: ExportedFile[] = [
  { id: "file-1", name: "july_budget_analysis.pdf", type: "PDF", size: "12 KB", created: "2026-07-10" },
  { id: "file-2", name: "q2_transactions_ledger.csv", type: "CSV", size: "45 KB", created: "2026-07-08" },
  { id: "file-3", name: "annual_savings_chart.json", type: "JSON", size: "8 KB", created: "2026-07-05" },
];

export default function Reports() {
  const { transactions } = useTransactions();
  const { theme } = useTheme();
  const ct = getChartTheme(theme);
  const [activeTab, setActiveTab] = useState<"dashboard" | "insights">("dashboard");

  // Local states for reports & files lists
  const [reportsList, setReportsList] = useState<GeneratedReport[]>(() => {
    const saved = localStorage.getItem("finwise_reports_list");
    return saved ? JSON.parse(saved) : INITIAL_REPORTS;
  });

  const [archiveFiles, setArchiveFiles] = useState<ExportedFile[]>(() => {
    const saved = localStorage.getItem("finwise_archive_files");
    return saved ? JSON.parse(saved) : INITIAL_ARCHIVE_FILES;
  });

  // Loading shimmers simulation
  const [isLoadingReports, setIsLoadingReports] = useState(false);
  const [generatingId, setGeneratingId] = useState<string | null>(null);

  // Preview Modal States
  const [previewTemplate, setPreviewTemplate] = useState<any | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("finwise_reports_list", JSON.stringify(reportsList));
  }, [reportsList]);

  useEffect(() => {
    localStorage.setItem("finwise_archive_files", JSON.stringify(archiveFiles));
  }, [archiveFiles]);

  // Dynamic values based on active transactions
  const totalIncome = transactions.filter((tx) => tx.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter((tx) => tx.type === "expense").reduce((s, t) => s + t.amount, 0);
  const totalSavings = totalIncome - totalExpense;
  const totalBudget = 5000;
  const utilization = totalBudget > 0 ? (totalExpense / totalBudget) * 100 : 0;

  // Determine top category name
  const catSums = transactions
    .filter((tx) => tx.type === "expense")
    .reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + tx.amount;
      return acc;
    }, {} as Record<string, number>);

  let topCategory = "N/A";
  let maxAmt = 0;
  Object.keys(catSums).forEach((cat) => {
    if (catSums[cat] > maxAmt) {
      maxAmt = catSums[cat];
      topCategory = cat;
    }
  });

  const reportsStats = {
    income: totalIncome,
    expense: totalExpense,
    savings: totalSavings,
    txCount: transactions.length,
    topCategory,
    utilization,
  };

  // Generate Report action handler
  const handleGenerateReport = (template: ReportTemplate) => {
    setGeneratingId(template.id);
    toast.loading(`Compiling layout for ${template.name}...`, { id: "rep-gen" });

    setTimeout(() => {
      const newReport: GeneratedReport = {
        id: `rep-${Date.now()}`,
        name: `${template.name} ${new Date().toLocaleString("default", { month: "short" })} PDF`,
        created: new Date().toISOString().split("T")[0],
        fileType: "PDF",
        status: "Completed",
      };

      const newArchive: ExportedFile = {
        id: `file-${Date.now()}`,
        name: `${template.name.toLowerCase().replace(/ /g, "_")}_${Date.now().toString().slice(-4)}.pdf`,
        type: "PDF",
        size: "14 KB",
        created: new Date().toISOString().split("T")[0],
      };

      setReportsList((prev) => [newReport, ...prev]);
      setArchiveFiles((prev) => [newArchive, ...prev]);
      setGeneratingId(null);
      toast.success(`${template.name} generated successfully!`, { id: "rep-gen" });
    }, 1500);
  };

  // Preview Modal click handler
  const handlePreviewReport = (template: any) => {
    setPreviewTemplate(template);
    setIsPreviewOpen(true);
  };

  // Download action triggers
  const handleDownloadReport = (rep: GeneratedReport) => {
    toast.success(`Downloaded ${rep.name} successfully!`);
  };

  const handleDownloadArchiveFile = (file: ExportedFile) => {
    toast.success(`Downloading ${file.name} (${file.size})...`);
  };

  // Delete actions
  const handleDeleteReport = (id: string) => {
    setReportsList((prev) => prev.filter((r) => r.id !== id));
    toast.success("Report record removed from list");
  };

  const handleDeleteArchiveFile = (id: string) => {
    setArchiveFiles((prev) => prev.filter((f) => f.id !== id));
    toast.success("File permanently deleted from archive");
  };

  // Chart options configurations
  const incExpCompareData = {
    labels: ["Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        label: "Income Inflows",
        data: [5200, 6000, 5800, 6000, totalIncome],
        backgroundColor: "rgba(34, 197, 94, 0.85)", // Green
        borderRadius: 4,
      },
      {
        label: "Expense Outflows",
        data: [3800, 4200, 3100, 2800, totalExpense],
        backgroundColor: "rgba(239, 68, 68, 0.85)", // Red
        borderRadius: 4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false }, ticks: { color: ct.tick, font: { size: 9 } } },
      y: { grid: { color: ct.grid }, ticks: { color: ct.tick, font: { size: 9 } } },
    },
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 pb-8 text-left">
      
      {/* Header and tabs controllers */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/20 pb-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-text-h">
            Reports & Imports Hub
          </h1>
          <p className="mt-1 text-sm text-muted">
            Compile visual transaction records, generate downloadable PDFs, and import CSV logs.
          </p>
        </div>

        {/* Tab selection */}
        <div className="flex rounded-full bg-card p-1 border border-border/30 gap-1 h-11 shrink-0 self-start md:self-auto select-none">
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition-all cursor-pointer ${
              activeTab === "dashboard"
                ? "bg-primary text-white shadow-sm"
                : "text-muted hover:text-text"
            }`}
            type="button"
          >
            <FileText className="h-4 w-4" />
            Reports Dashboard
          </button>
          <button
            onClick={() => setActiveTab("insights")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition-all cursor-pointer ${
              activeTab === "insights"
                ? "bg-primary text-white shadow-sm"
                : "text-muted hover:text-text"
            }`}
            type="button"
          >
            <Sparkles className="h-4 w-4" />
            AI Insights Assistant
          </button>
        </div>
      </div>

      {/* Tab routing bodies */}
      <AnimatePresence mode="wait">
        {activeTab === "insights" ? (
          <motion.div
            key="ai-insights-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {/* Phase 14 dashboard */}
            <AIInsights />
          </motion.div>
        ) : (
          <motion.div
            key="reports-dashboard-tab"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8 animate-fade-in"
          >
            {/* Top Summaries cards */}
            <SummaryCard
              income={totalIncome}
              expense={totalExpense}
              savings={totalSavings}
              txCount={transactions.length}
              topCategory={topCategory}
              utilization={utilization}
            />

            {/* Visual reports cards */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-text-h">Report Templates</h3>
                <p className="text-xs text-muted font-medium">Standard analytical layouts ready to generate</p>
              </div>

              <ReportCard
                onGenerate={handleGenerateReport}
                onPreview={handlePreviewReport}
                generatingId={generatingId}
              />
            </div>

            {/* Visual Performance compare charts */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-text-h">Analytical chart summary</h3>
                <p className="text-xs text-muted font-medium">Consolidated inflow vs outflow speed graphs</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Chart 1: Inflows vs Outflows comparisons */}
                <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md h-[250px] flex flex-col justify-between">
                  <h4 className="text-xs font-bold text-muted uppercase tracking-wider block">Income vs Expense compare</h4>
                  <div className="h-[160px] w-full mt-2">
                    <Bar data={incExpCompareData} options={chartOptions} />
                  </div>
                </div>

                {/* Shimmer skeleton templates loaders (demonstrating Loading States) */}
                <SkeletonCard />
                <ChartSkeleton />

              </div>
            </div>

            {/* CSV Import & PDF Export details row splitter */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Left Column: CSV Uploader */}
              <div className="lg:col-span-8 space-y-6">
                <CSVUploader />
                <ExportCard />
              </div>

              {/* Right Column: Guidelines Card */}
              <div className="lg:col-span-4 space-y-6">
                <ImportCard />
                <PDFExporter
                  onPreview={handlePreviewReport}
                  onDownload={(template) => {
                    const mockReport: GeneratedReport = {
                      id: `rep-${Date.now()}`,
                      name: `${template.name} Export`,
                      created: new Date().toISOString().split("T")[0],
                      fileType: "PDF",
                      status: "Completed",
                    };
                    setReportsList((prev) => [mockReport, ...prev]);
                    toast.success("PDF Export Completed Successfully");
                  }}
                />
              </div>

            </div>

            {/* Archive file manager list */}
            <FileManager
              files={archiveFiles}
              onDownload={handleDownloadArchiveFile}
              onDelete={handleDeleteArchiveFile}
            />

            {/* Generated Reports Table ledger */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-text-h flex items-center gap-2">
                  <FolderOpen className="h-5 w-5 text-primary" />
                  Generated Reports Ledger
                </h3>
                <p className="text-xs text-muted font-medium">Archived logs of generated PDF documents</p>
              </div>

              <ReportTable
                reports={reportsList}
                onDownload={handleDownloadReport}
                onDelete={handleDeleteReport}
                onPreview={handlePreviewReport}
              />
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Preview Modal rendering */}
      <PreviewModal
        isOpen={isPreviewOpen}
        onClose={() => {
          setIsPreviewOpen(false);
          setPreviewTemplate(null);
        }}
        reportName={previewTemplate ? previewTemplate.name : "Monthly Report Preview"}
        reportType={previewTemplate ? previewTemplate.type : "Monthly"}
        stats={reportsStats}
        onDownload={() => {
          setIsPreviewOpen(false);
          if (previewTemplate) {
            const newArchive: ExportedFile = {
              id: `file-${Date.now()}`,
              name: `${previewTemplate.name.toLowerCase().replace(/ /g, "_")}_prev_${Date.now().toString().slice(-4)}.pdf`,
              type: "PDF",
              size: "14 KB",
              created: new Date().toISOString().split("T")[0],
            };
            setArchiveFiles((prev) => [newArchive, ...prev]);
            toast.success("PDF exported successfully from preview");
          }
        }}
      />
    </div>
  );
}
export { Reports };
