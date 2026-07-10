import React, { useState, useEffect } from "react";
import {
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Edit2,
  Trash2,
  Briefcase,
  X,
  PlusCircle,
  FileSpreadsheet,
  Utensils,
  Car,
  Home,
  Gamepad2,
  GraduationCap,
  Laptop,
  Heart,
  ShoppingBag,
  Gift,
  TrendingUp,
  Lightbulb,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useTransactions, Transaction } from "../context/TransactionsContext";
import { formatCurrency } from "../lib/format";
import { toast } from "react-hot-toast";

// Modular Imports
import SearchBar from "./Search/SearchBar";
import FilterPanel from "./Search/FilterPanel";
import FilterChip from "./Search/FilterChip";
import AdvancedSearchModal, { FilterState } from "./Search/AdvancedSearchModal";
import SearchResults from "./Search/SearchResults";
import QuickFilters from "./Search/QuickFilters";

const CATEGORY_METADATA: Record<
  string,
  { icon: React.ComponentType<any>; bg: string; text: string; emoji: string }
> = {
  Food: { icon: Utensils, bg: "bg-orange-500/10", text: "text-orange-500", emoji: "🍔" },
  Transport: { icon: Car, bg: "bg-blue-500/10", text: "text-blue-500", emoji: "🚕" },
  Rent: { icon: Home, bg: "bg-rose-500/10", text: "text-rose-500", emoji: "🏠" },
  Entertainment: { icon: Gamepad2, bg: "bg-purple-500/10", text: "text-purple-500", emoji: "🎮" },
  Education: { icon: GraduationCap, bg: "bg-emerald-500/10", text: "text-emerald-500", emoji: "📚" },
  Software: { icon: Laptop, bg: "bg-indigo-500/10", text: "text-indigo-500", emoji: "💻" },
  Health: { icon: Heart, bg: "bg-pink-500/10", text: "text-pink-500", emoji: "❤️" },
  Shopping: { icon: ShoppingBag, bg: "bg-teal-500/10", text: "text-teal-500", emoji: "🛒" },
  Gifts: { icon: Gift, bg: "bg-red-500/10", text: "text-red-500", emoji: "🎁" },
  Salary: { icon: Briefcase, bg: "bg-green-500/10", text: "text-green-500", emoji: "💼" },
  Investments: { icon: TrendingUp, bg: "bg-cyan-500/10", text: "text-cyan-500", emoji: "📈" },
  Utilities: { icon: Lightbulb, bg: "bg-yellow-500/10", text: "text-yellow-500", emoji: "⚡" },
};

export default function TransactionTable() {
  const { transactions, deleteTransaction, openEditModal, openAddModal } = useTransactions();

  // 1. Initial State Definitions
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: "",
    type: "all",
    category: "all",
    month: "all",
    year: "all",
    paymentMethod: "all",
    minAmount: "",
    maxAmount: "",
    startDate: "",
    endDate: "",
    status: "all",
    merchant: "",
    sortBy: "newest",
  });

  const [quickFilter, setQuickFilter] = useState("all");
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    const saved = localStorage.getItem("finwise_recent_searches");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isFilterPanelOpen, setFilterPanelOpen] = useState(false);
  const [isAdvSearchOpen, setAdvSearchOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Persist recent searches
  useEffect(() => {
    localStorage.setItem("finwise_recent_searches", JSON.stringify(recentSearches));
  }, [recentSearches]);

  // Log recent search queries on submit / blur
  const logRecentSearch = (term: string) => {
    if (!term.trim()) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((t) => t !== term.trim());
      return [term.trim(), ...filtered].slice(0, 5); // Max 5 items
    });
  };

  // 2. Filter Application logic
  const filteredTransactions = transactions.filter((tx) => {
    // A. Text Search (Matches Merchant, Title, Category, Payment, Notes)
    const q = filters.searchQuery.toLowerCase();
    const matchesQuery =
      !q ||
      tx.merchant.toLowerCase().includes(q) ||
      tx.title.toLowerCase().includes(q) ||
      tx.category.toLowerCase().includes(q) ||
      tx.paymentMethod.toLowerCase().includes(q) ||
      (tx.notes && tx.notes.toLowerCase().includes(q));

    // B. Flow Type
    const matchesType = filters.type === "all" || tx.type === filters.type;

    // C. Category
    const matchesCategory = filters.category === "all" || tx.category === filters.category;

    // D. Period Month & Year
    const parts = tx.date.split("-"); // YYYY-MM-DD
    const matchesYear = filters.year === "all" || parts[0] === filters.year;
    const matchesMonth = filters.month === "all" || parts[1] === filters.month;

    // E. Payment Method
    const matchesPayment =
      filters.paymentMethod === "all" || tx.paymentMethod === filters.paymentMethod;

    // F. Amount bounds
    const min = parseFloat(filters.minAmount);
    const max = parseFloat(filters.maxAmount);
    const matchesMinAmount = isNaN(min) || tx.amount >= min;
    const matchesMaxAmount = isNaN(max) || tx.amount <= max;

    // G. Date Range Bounds
    const txTime = new Date(tx.date).getTime();
    const matchesStartDate = !filters.startDate || txTime >= new Date(filters.startDate).getTime();
    const matchesEndDate = !filters.endDate || txTime <= new Date(filters.endDate).getTime();

    // H. Status
    const matchesStatus = filters.status === "all" || tx.status === filters.status;

    // I. Merchant Partial Match
    const matchesMerchant =
      !filters.merchant.trim() ||
      tx.merchant.toLowerCase().includes(filters.merchant.trim().toLowerCase());

    // J. Quick Filter Overrides
    let matchesQuickFilter = true;
    if (quickFilter !== "all") {
      if (quickFilter === "today") {
        matchesQuickFilter = tx.date === "2026-07-10"; // Today's date in mock
      } else if (quickFilter === "week") {
        const dateDay = parseInt(parts[2], 10);
        matchesQuickFilter = tx.date.startsWith("2026-07") && dateDay >= 4 && dateDay <= 10;
      } else if (quickFilter === "month") {
        matchesQuickFilter = tx.date.startsWith("2026-07");
      } else if (quickFilter === "salary") {
        matchesQuickFilter = tx.type === "income" && tx.category === "Salary";
      } else if (quickFilter === "bills") {
        matchesQuickFilter = tx.type === "expense" && (tx.category === "Utilities" || tx.category === "Rent");
      } else if (quickFilter === "subscriptions") {
        matchesQuickFilter = tx.category === "Entertainment";
      } else {
        // Assume category check
        matchesQuickFilter = tx.category === quickFilter;
      }
    }

    return (
      matchesQuery &&
      matchesType &&
      matchesCategory &&
      matchesYear &&
      matchesMonth &&
      matchesPayment &&
      matchesMinAmount &&
      matchesMaxAmount &&
      matchesStartDate &&
      matchesEndDate &&
      matchesStatus &&
      matchesMerchant &&
      matchesQuickFilter
    );
  });

  // 3. Sorting logic
  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    switch (filters.sortBy) {
      case "newest":
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      case "oldest":
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      case "highest":
        return b.amount - a.amount;
      case "lowest":
        return a.amount - b.amount;
      case "alphabetical":
        return a.merchant.localeCompare(b.merchant);
      default:
        return 0;
    }
  });

  // 4. Pagination math
  const totalPages = Math.ceil(sortedTransactions.length / itemsPerPage);
  const paginatedTransactions = sortedTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  // 5. Change Handlers
  const handleFilterChange = (key: keyof FilterState, val: any) => {
    setFilters((prev) => ({ ...prev, [key]: val }));
    setCurrentPage(1);

    if (key === "searchQuery" && val.trim()) {
      // Log search on debounced timing or delay, for now log directly
    }
  };

  const handleResetFilters = () => {
    setFilters({
      searchQuery: "",
      type: "all",
      category: "all",
      month: "all",
      year: "all",
      paymentMethod: "all",
      minAmount: "",
      maxAmount: "",
      startDate: "",
      endDate: "",
      status: "all",
      merchant: "",
      sortBy: "newest",
    });
    setQuickFilter("all");
    setCurrentPage(1);
    toast.success("Filters reset successfully");
  };

  // Calculations for SearchResults panel
  const resultsCount = sortedTransactions.length;
  const matchIncomeAmt = sortedTransactions.filter((tx) => tx.type === "income").reduce((s, tx) => s + tx.amount, 0);
  const matchExpenseAmt = sortedTransactions.filter((tx) => tx.type === "expense").reduce((s, tx) => s + tx.amount, 0);
  const netBalanceAmt = matchIncomeAmt - matchExpenseAmt;

  // Active filter items check (to display chips)
  const activeChips: { key: keyof FilterState; label: string }[] = [];
  if (filters.type !== "all") activeChips.push({ key: "type", label: `Type: ${filters.type}` });
  if (filters.category !== "all") activeChips.push({ key: "category", label: `Cat: ${filters.category}` });
  if (filters.year !== "all") activeChips.push({ key: "year", label: `Year: ${filters.year}` });
  if (filters.month !== "all") activeChips.push({ key: "month", label: `Month: ${filters.month}` });
  if (filters.paymentMethod !== "all") activeChips.push({ key: "paymentMethod", label: `Payment: ${filters.paymentMethod}` });
  if (filters.status !== "all") activeChips.push({ key: "status", label: `Status: ${filters.status}` });
  if (filters.minAmount) activeChips.push({ key: "minAmount", label: `Min: $${filters.minAmount}` });
  if (filters.maxAmount) activeChips.push({ key: "maxAmount", label: `Max: $${filters.maxAmount}` });
  if (filters.startDate) activeChips.push({ key: "startDate", label: `From: ${filters.startDate}` });
  if (filters.endDate) activeChips.push({ key: "endDate", label: `To: ${filters.endDate}` });
  if (filters.merchant.trim()) activeChips.push({ key: "merchant", label: `Merchant: ${filters.merchant}` });

  const clearChip = (key: keyof FilterState) => {
    handleFilterChange(key, key === "sortBy" ? "newest" : key === "type" || key === "category" || key === "month" || key === "year" || key === "paymentMethod" || key === "status" ? "all" : "");
  };

  // Export handlers
  const handleExportCSV = () => {
    toast.success(`Exporting ${resultsCount} transactions to CSV...`);
  };

  const handleExportPDF = () => {
    toast.loading("Generating PDF document...", { id: "pdf-doc" });
    setTimeout(() => {
      toast.success("PDF report generated successfully!", { id: "pdf-doc" });
    }, 1500);
  };

  const getInitials = (merchant: string) => {
    if (!merchant || !merchant.trim()) return "TX";
    return merchant
      .trim()
      .split(/\s+/)
      .map((word) => word[0])
      .filter(Boolean)
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className="space-y-6">
      {/* Controls Container Card (Search, quick filters, collapse panel button) */}
      <div className="rounded-card border border-border/40 bg-card/45 p-6 shadow-card backdrop-blur-md space-y-4">
        
        {/* Search Row */}
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1 min-w-0">
            <SearchBar
              value={filters.searchQuery}
              onChange={(val) => handleFilterChange("searchQuery", val)}
              recentSearches={recentSearches}
              onRecentSearchClick={(term) => handleFilterChange("searchQuery", term)}
              onClear={() => handleFilterChange("searchQuery", "")}
            />
          </div>

          <div className="flex gap-2 shrink-0">
            {/* Collapse Panel Toggle Button */}
            <button
              onClick={() => {
                setFilterPanelOpen(!isFilterPanelOpen);
                logRecentSearch(filters.searchQuery);
              }}
              className={`flex items-center gap-2 rounded-inner border px-4 py-3 text-sm font-semibold transition-all cursor-pointer ${
                isFilterPanelOpen
                  ? "bg-primary/10 border-primary/30 text-primary"
                  : "border-border/60 hover:bg-black/5 text-text"
              }`}
              type="button"
            >
              <SlidersHorizontal className="h-4.5 w-4.5" />
              <span>Filters</span>
            </button>

            {/* Advanced Search Modal Toggle Button */}
            <button
              onClick={() => setAdvSearchOpen(true)}
              className="flex items-center gap-2 rounded-inner bg-bg/50 border border-border/60 px-4 py-3 text-sm font-semibold text-text hover:bg-black/5 cursor-pointer transition-colors"
              type="button"
            >
              Advanced Query
            </button>
          </div>
        </div>

        {/* Quick filters pills button row */}
        <QuickFilters activeFilter={quickFilter} onFilterChange={setQuickFilter} />

        {/* Selected filters chips bar */}
        <AnimatePresence>
          {activeChips.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/20"
            >
              <span className="text-[10px] font-bold text-muted uppercase tracking-wider">Active:</span>
              {activeChips.map((chip) => (
                <FilterChip
                  key={chip.key}
                  label={chip.label}
                  onClear={() => clearChip(chip.key)}
                />
              ))}
              <button
                onClick={handleResetFilters}
                className="text-[10px] font-bold text-primary hover:underline ml-1"
                type="button"
              >
                Clear All
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Collapsible advanced filters panel */}
      <AnimatePresence>
        {isFilterPanelOpen && (
          <FilterPanel
            isOpen={isFilterPanelOpen}
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
            onExportCSV={handleExportCSV}
            onExportPDF={handleExportPDF}
            onClose={() => setFilterPanelOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Advanced Combination search modal mount */}
      <AdvancedSearchModal
        isOpen={isAdvSearchOpen}
        onClose={() => setAdvSearchOpen(false)}
        filters={filters}
        onApply={(updated) => {
          setFilters(updated);
          toast.success("Advanced combinations applied");
        }}
      />

      {/* Search results statistics totals panel */}
      <SearchResults
        count={resultsCount}
        totalAmount={netBalanceAmt}
        incomeAmount={matchIncomeAmt}
        expenseAmount={matchExpenseAmt}
        formatFn={formatCurrency}
      />

      {/* Transaction Table Card */}
      <div className="overflow-hidden rounded-card border border-border/40 bg-card/45 shadow-card backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border/40 bg-black/[0.02] text-xs font-semibold uppercase tracking-wider text-muted select-none">
                <th className="px-6 py-4">Merchant / Title</th>
                <th className="px-6 py-4 hidden md:table-cell">Category</th>
                <th className="px-6 py-4 hidden sm:table-cell">Date</th>
                <th className="px-6 py-4 hidden lg:table-cell">Payment Method</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4 hidden sm:table-cell">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              <AnimatePresence mode="popLayout">
                {paginatedTransactions.map((tx) => {
                  const meta = CATEGORY_METADATA[tx.category] || {
                    icon: Briefcase,
                    bg: "bg-gray-500/10",
                    text: "text-gray-500",
                    emoji: "💼",
                  };
                  const CategoryIcon = meta.icon;

                  return (
                    <motion.tr
                      key={tx.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                      className="group transition-colors hover:bg-black/[0.01]"
                    >
                      {/* Merchant */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold bg-primary/10 text-primary border border-primary/15">
                            {getInitials(tx.merchant)}
                          </div>
                          <div className="leading-tight">
                            <div className="font-semibold text-text-h">{tx.merchant}</div>
                            <div className="text-xs text-muted font-medium">{tx.title}</div>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4 hidden md:table-cell">
                        <div className="inline-flex items-center gap-2 rounded-full px-2.5 py-1 bg-bg border border-border/30 text-xs font-semibold text-text">
                          <span className={`grid h-5 w-5 place-items-center rounded-full ${meta.bg} ${meta.text}`}>
                            <CategoryIcon className="h-3 w-3" />
                          </span>
                          {tx.category}
                        </div>
                      </td>

                      {/* Date */}
                      <td className="px-6 py-4 hidden sm:table-cell text-muted font-medium">
                        {tx.date}
                      </td>

                      {/* Payment Method */}
                      <td className="px-6 py-4 hidden lg:table-cell text-muted font-medium">
                        {tx.paymentMethod}
                      </td>

                      {/* Amount */}
                      <td className="px-6 py-4 font-bold">
                        <span
                          className={`inline-flex items-center gap-0.5 ${
                            tx.type === "income" ? "text-positive" : "text-text-h"
                          }`}
                        >
                          {tx.type === "income" ? "+" : "-"}
                          {formatCurrency(tx.amount)}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4 hidden sm:table-cell">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            tx.status === "Completed"
                              ? "bg-positive/10 text-positive"
                              : tx.status === "Pending"
                              ? "bg-warning/10 text-warning"
                              : "bg-negative/10 text-negative"
                          }`}
                        >
                          {tx.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => openEditModal(tx)}
                            className="rounded-full p-1.5 text-muted hover:bg-black/5 hover:text-text transition-colors"
                            title="Edit"
                            type="button"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => deleteTransaction(tx.id)}
                            className="rounded-full p-1.5 text-muted hover:bg-negative/10 hover:text-negative transition-colors"
                            title="Delete"
                            type="button"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>

              {/* Empty state fallback when filters find nothing */}
              {resultsCount === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-16 text-center">
                    <div className="mx-auto flex max-w-[340px] flex-col items-center justify-center">
                      <div className="grid h-12 w-12 place-items-center rounded-full bg-border/20 text-muted mb-4 animate-bounce">
                        <X className="h-6 w-6" />
                      </div>
                      <h4 className="font-bold text-text-h">No matching transactions found</h4>
                      <p className="mt-1 text-xs text-muted leading-relaxed">
                        We couldn't locate any records matching your search queries or combination filter options.
                      </p>
                      <button
                        onClick={handleResetFilters}
                        className="mt-6 rounded-full bg-primary/10 border border-primary/20 hover:bg-primary/20 px-5 py-2 text-xs font-bold text-primary transition-all cursor-pointer"
                        type="button"
                      >
                        Reset Search Filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls */}
        {resultsCount > 0 && (
          <div className="flex items-center justify-between border-t border-border/40 px-6 py-4 bg-black/[0.01]">
            <p className="text-xs font-semibold text-muted">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(currentPage * itemsPerPage, resultsCount)} of {resultsCount} items
            </p>
            <div className="flex items-center gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-bg text-muted transition-colors hover:text-text disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                type="button"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-sm font-semibold text-text">
                {currentPage} / {totalPages || 1}
              </span>
              <button
                disabled={currentPage === totalPages || totalPages === 0}
                onClick={() => handlePageChange(currentPage + 1)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-bg text-muted transition-colors hover:text-text disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                type="button"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export { CATEGORY_METADATA };
